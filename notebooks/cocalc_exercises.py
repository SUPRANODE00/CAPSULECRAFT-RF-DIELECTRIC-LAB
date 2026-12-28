#!/usr/bin/env python3
"""CoCalc exercises — CAPSULECRAFT RF Dielectric Lab (REAL published data).

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"
Standard library only. Real published tissue values with citations (same
points as data/materials.json); real homogeneous plane-wave computation.
Literature reference values, not a measurement of any person, not
safety/compliance data. external_actions_enabled=false. Live RF: UNAVAILABLE.
Paste into a CoCalc (cocalc.ai) Python notebook or run: python3 cocalc_exercises.py

Sources: gabriel1996-via-rashed2020 = Gabriel et al. (1996) via Rashed et
al., Phys. Med. Biol. 65 (2020) Table 1; moqadam-kazemi2023 = Scientific
Reports (2023) Table 2 at 2.45 GHz; bouamra2022-ifac = Intl. J. Electronics
and Telecommunications 68(2) (2022) Table I at 5.8 GHz. Blood at 5.8 GHz is
UNAVAILABLE in these sources and is not interpolated.
"""
import cmath
import math

EPS0 = 8.8541878128e-12
MU0 = 4 * math.pi * 1e-7
C0 = 299792458.0

# (label, frequency_hz, eps_prime, sigma_s_per_m, density_kg_m3, source)
POINTS = [
    ("Muscle (real published tissue data)", 9e+08, 55.03, 0.94, 1090, "gabriel1996-via-rashed2020"),
    ("Muscle (real published tissue data)", 1.8e+09, 53.55, 1.34, 1090, "gabriel1996-via-rashed2020"),
    ("Muscle (real published tissue data)", 2.45e+09, 52.7, 1.74, 1090, "moqadam-kazemi2023"),
    ("Muscle (real published tissue data)", 3e+09, 52.06, 2.14, 1090, "gabriel1996-via-rashed2020"),
    ("Muscle (real published tissue data)", 5.8e+09, 48.485, 4.962, 1090, "bouamra2022-ifac"),
    ("Skin, dry (real published tissue data)", 9e+08, 41.41, 0.87, 1109, "gabriel1996-via-rashed2020"),
    ("Skin, dry (real published tissue data)", 1.8e+09, 38.87, 1.18, 1109, "gabriel1996-via-rashed2020"),
    ("Skin, dry (real published tissue data)", 2.45e+09, 38, 1.46, 1109, "moqadam-kazemi2023"),
    ("Skin, dry (real published tissue data)", 3e+09, 37.45, 1.74, 1109, "gabriel1996-via-rashed2020"),
    ("Skin, dry (real published tissue data)", 5.8e+09, 35.114, 3.717, 1109, "bouamra2022-ifac"),
    ("Fat, not infiltrated (real published tissue data)", 9e+08, 5.46, 0.05, 911, "gabriel1996-via-rashed2020"),
    ("Fat, not infiltrated (real published tissue data)", 1.8e+09, 5.35, 0.08, 911, "gabriel1996-via-rashed2020"),
    ("Fat, not infiltrated (real published tissue data)", 2.45e+09, 5.28, 0.11, 911, "moqadam-kazemi2023"),
    ("Fat, not infiltrated (real published tissue data)", 3e+09, 5.22, 0.13, 911, "gabriel1996-via-rashed2020"),
    ("Fat, not infiltrated (real published tissue data)", 5.8e+09, 4.954, 0.293, 911, "bouamra2022-ifac"),
    ("Blood (real published tissue data)", 9e+08, 61.36, 1.54, 1050, "gabriel1996-via-rashed2020"),
    ("Blood (real published tissue data)", 1.8e+09, 59.37, 2.04, 1050, "gabriel1996-via-rashed2020"),
    ("Blood (real published tissue data)", 2.45e+09, 58.2, 2.54, 1050, "moqadam-kazemi2023"),
    ("Blood (real published tissue data)", 3e+09, 57.35, 3.05, 1050, "gabriel1996-via-rashed2020"),
    ("Bone, cortical (real published tissue data)", 9e+08, 12.45, 0.14, 1908, "gabriel1996-via-rashed2020"),
    ("Bone, cortical (real published tissue data)", 1.8e+09, 11.78, 0.28, 1908, "gabriel1996-via-rashed2020"),
    ("Bone, cortical (real published tissue data)", 2.45e+09, 11.4, 0.39, 1908, "moqadam-kazemi2023"),
    ("Bone, cortical (real published tissue data)", 3e+09, 11.07, 0.51, 1908, "gabriel1996-via-rashed2020"),
    ("Bone, cortical (real published tissue data)", 5.8e+09, 9.674, 1.154, 1908, "bouamra2022-ifac"),
]


def calculate(frequency_hz, eps_r, conductivity):
    """Published sigma is effective conductivity: eps'' = sigma/(omega*eps0)."""
    omega = 2 * math.pi * frequency_hz
    eps_pp = conductivity / (omega * EPS0)
    ratio = eps_pp / eps_r
    root = math.sqrt(1 + ratio * ratio)
    alpha = omega * math.sqrt((MU0 * EPS0 * eps_r / 2) * (root - 1))
    beta = omega * math.sqrt((MU0 * EPS0 * eps_r / 2) * (root + 1))
    # Exercise M (Advance 36): phase constant beta / phase velocity
    # in Python, second node for Advance 35. beta takes the +1 root
    # (alpha the -1); vp = omega/beta = f*lambda, a constant-phase
    # speed only. Group velocity is UNAVAILABLE from a single cited
    # point and is not finite-differenced across sparse points.
    vp = omega / beta
    # Exercise O (Advance 42): attenuation in dB in Python, second
    # node for Advance 41. Field 20*log10(e^-az) and power
    # 10*log10(e^-2az) give the SAME rate 8.685889638*alpha dB/m;
    # 4.343*alpha halves it and 17.372*alpha doubles it, both errors.
    # Half-power distance ln2/(2 alpha) is the 3.0103 dB distance;
    # ln2/alpha is half-field (6.0206 dB). Skin depth 1/alpha is
    # exactly the 8.686 dB distance. Model quantities at one cited
    # point only -- never a dose, not a measured depth.
    db_per_m = alpha * 8.685889638
    # Exercise S (Advance 54): complex refractive index in Python,
    # second node for Advance 53. N = n' - j*kappa = sqrt(eps'-j eps'')
    # at mu_r=1, e^(j omega t); n' = beta/k0 (the slowing factor),
    # kappa = alpha/k0 >= 0 for a passive lossy point, |N| = sqrt(|eps|)
    # is neither part. Identities n'^2-kappa^2 = eps', 2 n' kappa =
    # eps''. Lossless input gives kappa 0 and n' = |N| = sqrt(eps').
    # Model quantities at one cited point -- not a measured optical
    # index of any person.
    eps_mag = math.hypot(eps_r, eps_pp)
    n_real = math.sqrt((eps_mag + eps_r) / 2)
    kappa = math.sqrt((eps_mag - eps_r) / 2)
    # Exercise U (Advance 60): propagation constant gamma = alpha +
    # j*beta in Python, second node for Advance 59. gamma = j*k0*N
    # (N = n' - j*kappa) under e^(j omega t); |gamma| = hypot(alpha,
    # beta), phase atan2(beta, alpha) in (0, 90) deg at a lossy cited
    # point, exactly 90 deg lossless (alpha 0), never scalar alpha+
    # beta. Phase = 90 deg - eta phase. Opposite convention
    # conjugates gamma and negates phase; magnitudes unchanged.
    # Model quantity at one cited point -- not a dose/safe depth.
    # Exercise W (Advance 66): complex permittivity in Python,
    # second node for Advance 65. eps = eps' - j*eps'' under
    # e^(j omega t): real part eps', imag part -eps'' (negative
    # for passive loss), |eps| = hypot(eps', eps''), phase
    # -atan2(eps'', eps') = -(loss angle), exactly 0 lossless.
    # Identities N^2 = eps, eta phase = -phase/2, gamma phase =
    # 90 + phase/2. Parts are never added as scalars; sigma filed
    # as eps'' gives the near-lossless 52.73 / -1.89 deg look-alike.
    # Model quantity at one cited point -- not a dose/safe depth.
    # Exercise Y (Advance 72): intrinsic impedance eta in Python,
    # second node for Advance 71. eta = eta0/sqrt(eps'-j*eps'') at
    # mu_r=1, e^(j omega t): |eta| = eta0/sqrt(|eps|), phase
    # +0.5*atan2(eps'', eps') = -phase(eps)/2 >= 0 for passive
    # loss, exactly 0 lossless; eta = |eta|*(cos+j*sin). Identities
    # eta*N = eta0, eta = j*omega*mu0/gamma (phase 90-phase(gamma)),
    # and eta matches interface_reflection's eta for same medium.
    # Parts are never added as scalars (56.86 != |eta| 51.16 muscle).
    # Model quantity at one cited point -- not a dose/safe depth/
    # shielding specification, not a measured impedance.
    eta0 = math.sqrt(MU0 / EPS0)
    eta_mag = eta0 / math.sqrt(eps_mag)
    eta_phase_rad = 0.5 * math.atan2(eps_pp, eps_r)
    # Exercise AA (Advance 78): intrinsic admittance Y = 1/eta in
    # Python, second node for Advance 77. Y = G + jB (siemens):
    # |Y| = 1/|eta|, phase(Y) = -phase(eta) = phase(eps)/2 <= 0
    # for passive loss under e^(j omega t), exactly 0 lossless;
    # G = Re(eta)/|eta|^2 >= 0, B = -Im(eta)/|eta|^2 <= 0.
    # Identities Y*eta = 1, Y = N/eta0. G is not sigma (muscle
    # G 19.41 mS vs sigma 1.74 S/m); parts never added as scalars.
    # Model quantity at one cited point -- not a dose/safe depth/
    # shielding specification, not a measured admittance.
    y_mag = 1 / eta_mag
    y_phase_rad = -eta_phase_rad
    # Exercise AG (Advance 96): attenuation per wavelength in
    # Python, second node for Advance 95. alpha*lambda (lambda in
    # medium = 2*pi/beta) = 2*pi*kappa/n' = 2*pi*tan(delta/2),
    # dimensionless Np/lambda; dB/lambda shares the 8.685889638
    # rate; field remaining exp(-alpha*lambda), power its square;
    # skin depth in wavelengths 1/(alpha*lambda), math.inf when
    # lossless (then alpha*lambda 0, both fractions exactly 1).
    # Ordering follows tan delta, not alpha. Model quantity at one
    # cited point -- not a dose/safe depth/shielding specification.
    alpha_lambda = alpha * (2 * math.pi / beta)
    # Exercise AI (Advance 102): wavelength in the medium in
    # Python, second node for Advance 101. lambda = 2*pi/beta =
    # lambda0/n'; half/quarter are exact fractions (model lengths
    # only, never a build/exposure thickness); compression
    # lambda0/lambda = beta/k0 = n'; cycles per metre 1/lambda =
    # beta/(2*pi), NOT beta. Lossless lambda = lambda0/sqrt(eps')
    # is the near-miss (muscle 16.856 vs 16.735 mm). Model
    # quantity at one cited point -- not a dose/safe depth.
    wavelength_medium = 2 * math.pi / beta
    wavelength_free_space = C0 / frequency_hz
    # Exercise AK (Advance 108): phase delay / period / k0 in
    # Python, second node for Advance 107. k0 = omega/c, T = 1/f
    # (both tissue-invariant at one frequency); phase delay per
    # metre 1/vp = beta/omega = n'/c, per mm the same digits in
    # ps/mm, per wavelength lambda/vp = T exactly; free-space
    # delay 1/c. Identities beta = n'*k0, alpha = kappa*k0.
    # Phase delay is not group delay: group delay UNAVAILABLE
    # from a single cited point, never finite-differenced.
    # Model quantity at one cited point -- not a dose/safe depth/
    # signal-arrival time.
    free_space_wavenumber = omega / C0
    period = 1 / frequency_hz
    phase_delay_per_metre = 1 / vp
    # Exercise AM (Advance 114): charge-relaxation time in
    # Python, second node for Advance 113. tau = eps0*eps'/sigma
    # = eps'/(omega*eps''); omega*tau = eps'/eps'' = Q exactly;
    # formal f_r = 1/(2*pi*tau) = f*tan(delta), arithmetic only
    # (eps'/sigma at f_r are uncited, no crossover claimed).
    # Lossless: tau and omega*tau math.inf, formal f_r 0. Tau has
    # no f in it, so GHz-as-MHz leaves tau and collapses omega*tau.
    # Model quantity at one cited point -- not a dose/safe depth/
    # measured decay.
    charge_relaxation_time = (EPS0 * eps_r / conductivity
                              if conductivity > 0 else math.inf)
    charge_relaxation_omega_tau = (eps_r / eps_pp
                                   if eps_pp > 0 else math.inf)
    formal_relaxation_frequency = (frequency_hz * ratio
                                   if eps_pp > 0 else 0)
    # Exercise AO (Advance 120): conduction vs displacement
    # current density per unit E-field in Python, second node
    # for Advance 119. J_c = omega*eps0*eps'' = sigma_eff (in
    # phase with E), J_d = omega*eps0*eps' (90 deg ahead, the j
    # term), |J| = omega*eps0*|eps| hypotenuse, never scalar
    # sum; J_c/J_d = tan delta exactly, J_d/J_c = Q = omega*tau,
    # phase(J/E) = atan2(J_d, J_c) = 90 deg - loss angle (90 deg
    # lossless, J_c 0, J_d/J_c math.inf). Displacement dominates
    # every cited point; only J_c dissipates. Model quantity at
    # one cited point -- not a measured current/dose/exposure.
    conduction_current = omega * EPS0 * eps_pp
    displacement_current = omega * EPS0 * eps_r
    # Exercise AQ (Advance 126): complex Poynting vector /
    # time-average power density per unit RMS E-field in Python,
    # second node for Advance 125. RMS phasors, e^(j omega t):
    # S_c = conj(Y) = G - jB, <S> = Re(S_c) = n'/eta0,
    # Im(S_c) = -B = kappa/eta0 >= 0 reactive, |S_c| = |Y|,
    # phase(S_c) = +phase(eta) = loss angle/2, Im/Re = kappa/n'
    # NOT tan delta. Identity 2*alpha*Re(S_c) = sigma_eff.
    # Peak phasors give exactly half; convention filed with the
    # number. Lossless Im/phase exactly 0. Model quantity at one
    # cited point -- not measured power/dose/exposure.
    poynting_real = y_mag * math.cos(y_phase_rad)
    poynting_imag = -y_mag * math.sin(y_phase_rad)
    # Exercise Q (Advance 48): loss tangent in Python, second node
    # for Advance 47. tan delta = eps''/eps' (dimensionless; eps''
    # first, never sigma/eps'); loss angle atan(tan delta) in
    # degrees -- NOT skin depth delta=1/alpha in metres; Q =
    # 1/tan delta (math.inf when lossless, never a fabricated
    # large number). Eta phase is exactly half the loss angle.
    return {
        "eps_double_prime": eps_pp,
        "effective_loss_tangent": ratio,
        "loss_angle_deg": math.degrees(math.atan(ratio)),
        "quality_factor": (1 / ratio if ratio > 0 else math.inf),
        "attenuation_np_per_m": alpha,
        "skin_depth_m": (1 / alpha if alpha > 0 else math.inf),
        "wavelength_in_medium_m": 2 * math.pi / beta,
        "phase_constant_rad_per_m": beta,
        "phase_velocity_m_per_s": vp,
        "slowing_factor": C0 / vp,
        "phase_advance_deg_per_mm": math.degrees(beta * 0.001),
        "attenuation_db_per_m": db_per_m,
        "attenuation_db_per_cm": db_per_m / 100,
        "attenuation_db_per_mm": db_per_m / 1000,
        "half_power_distance_m": (math.log(2) / (2 * alpha)
                                  if alpha > 0 else math.inf),
        "ten_db_distance_m": (10 / db_per_m if alpha > 0 else math.inf),
        "refractive_index_real": n_real,
        "extinction_coefficient": kappa,
        "refractive_index_magnitude": math.sqrt(eps_mag),
        "propagation_constant_real": alpha,
        "propagation_constant_imag": beta,
        "propagation_constant_magnitude_per_m": math.hypot(alpha, beta),
        "propagation_constant_phase_deg": math.degrees(
            math.atan2(beta, alpha)),
        "complex_permittivity_real": eps_r,
        "complex_permittivity_imag": -eps_pp,
        "complex_permittivity_magnitude": eps_mag,
        "complex_permittivity_phase_deg": -math.degrees(
            math.atan2(eps_pp, eps_r)),
        "intrinsic_impedance_real_ohm": eta_mag * math.cos(eta_phase_rad),
        "intrinsic_impedance_imag_ohm": eta_mag * math.sin(eta_phase_rad),
        "intrinsic_impedance_magnitude_ohm": eta_mag,
        "intrinsic_impedance_phase_deg": math.degrees(eta_phase_rad),
        "intrinsic_admittance_real_s": y_mag * math.cos(y_phase_rad),
        "intrinsic_admittance_imag_s": y_mag * math.sin(y_phase_rad),
        "intrinsic_admittance_magnitude_s": y_mag,
        "intrinsic_admittance_phase_deg": math.degrees(y_phase_rad),
        "attenuation_np_per_wavelength": alpha_lambda,
        "attenuation_db_per_wavelength": alpha_lambda * 8.685889638,
        "field_remaining_after_one_wavelength": math.exp(-alpha_lambda),
        "power_remaining_after_one_wavelength": math.exp(-2 * alpha_lambda),
        "skin_depth_in_wavelengths": (1 / alpha_lambda
                                      if alpha_lambda > 0 else math.inf),
        "wavelength_free_space_m": wavelength_free_space,
        "half_wavelength_in_medium_m": wavelength_medium / 2,
        "quarter_wavelength_in_medium_m": wavelength_medium / 4,
        "wavelength_compression_ratio": (wavelength_free_space
                                         / wavelength_medium),
        "cycles_per_metre": 1 / wavelength_medium,
        "free_space_wavenumber_rad_per_m": free_space_wavenumber,
        "period_s": period,
        "phase_delay_per_metre_s": phase_delay_per_metre,
        "phase_delay_per_mm_s": phase_delay_per_metre / 1000,
        "phase_delay_per_wavelength_s": wavelength_medium / vp,
        "phase_delay_free_space_per_metre_s": 1 / C0,
        "charge_relaxation_time_s": charge_relaxation_time,
        "charge_relaxation_omega_tau": charge_relaxation_omega_tau,
        "formal_relaxation_frequency_hz": formal_relaxation_frequency,
        "conduction_current_density_per_unit_e_field": conduction_current,
        "displacement_current_density_per_unit_e_field": displacement_current,
        "total_current_density_magnitude_per_unit_e_field": math.hypot(
            conduction_current, displacement_current),
        "conduction_to_displacement_ratio": ratio,
        "displacement_to_conduction_ratio": (1 / ratio
                                             if ratio > 0 else math.inf),
        "total_current_phase_deg": math.degrees(
            math.atan2(displacement_current, conduction_current)),
        "complex_poynting_real_per_unit_rms_e_field_w_per_m2":
            poynting_real,
        "complex_poynting_imag_per_unit_rms_e_field_w_per_m2":
            poynting_imag,
        "complex_poynting_magnitude_per_unit_rms_e_field_w_per_m2":
            y_mag,
        "complex_poynting_phase_deg": math.degrees(eta_phase_rad),
        "reactive_to_real_poynting_ratio": (poynting_imag / poynting_real
                                            if poynting_real > 0
                                            else math.inf),
        "time_average_power_density_per_unit_rms_e_field_w_per_m2":
            poynting_real,
    }


# Exercise D (Advance 9): grade a dual-node mismatch by signature.
# Reference is the cited muscle 2.45 GHz point (Moqadam & Kazemi 2023
# Table 2: eps' 52.7, sigma 1.74 S/m). Wrong-input signatures below are
# diagnostics recomputed from that cited point, not data. An unmatched
# report is UNKNOWN: log both input sets, never average or edit cited
# values. Blood 5.8 GHz stays UNAVAILABLE and is not graded.
SIGNATURES = [
    ("CORRECT", 12.766, 44.83, 16.74),
    ("TAN_DELTA_DOUBLE_COUNT", 25.532, 87.89, 16.41),
    ("GHZ_AS_MHZ", 12765.992, 4.09, 1528.43),
    ("WRONG_POINT_3GHZ", 12.822, 55.46, 13.75),
]


def grade_mismatch(eps_double_prime, alpha_np_per_m, lambda_medium_mm,
                   rel_tol=0.01):
    """Return the signature name matching a reported triple within
    rel_tol on every field, else UNKNOWN_LOG_BOTH_INPUT_SETS."""
    for name, eps_pp, alpha, lam in SIGNATURES:
        if (abs(eps_double_prime - eps_pp) <= rel_tol * eps_pp
                and abs(alpha_np_per_m - alpha) <= rel_tol * alpha
                and abs(lambda_medium_mm - lam) <= rel_tol * lam):
            return name
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"


# Exercise E (Advance 12): interface reflection Gamma in Python, the
# second node for Advance 11's browser computation. Same cited 2.45 GHz
# points (Moqadam & Kazemi 2023 Table 2); complex eta via cmath.
# Blood 5.8 GHz stays UNAVAILABLE and is not used.
def interface_reflection(frequency_hz, eps1, sigma1, eps2, sigma2):
    """Gamma = (eta2-eta1)/(eta2+eta1), eta = sqrt(mu0/(eps0*(eps'-j eps''))).
    Reflected power fraction |Gamma|^2; crossing at the interface is
    1-|Gamma|^2, before attenuation inside medium 2."""
    def eta(eps_r, sigma):
        eps_pp = sigma / (2 * math.pi * frequency_hz * EPS0)
        return cmath.sqrt(MU0 / (EPS0 * complex(eps_r, -eps_pp)))
    eta1, eta2 = eta(eps1, sigma1), eta(eps2, sigma2)
    gamma = (eta2 - eta1) / (eta2 + eta1)
    # Exercise G (Advance 18): tau = 1+Gamma = 2*eta2/(eta1+eta2), an
    # E-field ratio (can exceed 1 into higher eta; |tau|^2 is never a
    # power fraction), plus the distinctly named transmitted/incident
    # Poynting ratio |tau|^2*Re(1/eta2)/Re(1/eta1), which differs from
    # the 1-|Gamma|^2 crossing convention when both media are lossy.
    tau = 1 + gamma
    return {"eta1": eta1, "eta2": eta2, "gamma": gamma,
            "gamma_magnitude": abs(gamma),
            "tau": tau, "tau_magnitude": abs(tau),
            "tau_phase_deg": math.degrees(cmath.phase(tau)),
            "reflected_power_fraction": abs(gamma) ** 2,
            "transmitted_power_fraction_at_interface": 1 - abs(gamma) ** 2,
            "transmitted_poynting_ratio": abs(tau) ** 2
            * (1 / eta2).real / (1 / eta1).real,
            # Exercise I (Advance 24): return loss / mismatch loss
            # readouts of |Gamma| only (second node for Advance 23).
            # RL = -20*log10|Gamma| dB (field ratio; larger = less
            # reflected; Gamma=0 gives inf, not 0); ML =
            # -10*log10(1-|Gamma|^2) dB (crossing-power shortfall).
            # Both direction-symmetric, unlike tau.
            "return_loss_db": (-20 * math.log10(abs(gamma))
                               if abs(gamma) > 0 else math.inf),
            "mismatch_loss_db": (-10 * math.log10(1 - abs(gamma) ** 2)
                                 if abs(gamma) < 1 else math.inf),
            "vswr": ((1 + abs(gamma)) / (1 - abs(gamma))
                     if abs(gamma) < 1 else math.inf),
            # Exercise K (Advance 30): Gamma/eta phase angles in
            # degrees (second node for Advance 29), e^(jwt)
            # convention: eps = eps' - j eps'', eta phase =
            # 0.5*atan(eps''/eps') >= 0 for passive lossy media,
            # gamma phase = atan2(Im, Re) in (-180, 180]. Gamma = 0
            # has no phase: math.nan, never cmath.phase(0j) = 0.0.
            # Opposite convention negates every phase, magnitudes
            # unchanged; a phase without its convention is not a
            # result.
            "eta1_phase_deg": math.degrees(cmath.phase(eta1)),
            "eta2_phase_deg": math.degrees(cmath.phase(eta2)),
            "gamma_phase_deg": (math.degrees(cmath.phase(gamma))
                                if gamma != 0 else math.nan),
            # Exercise AC (Advance 84): Gamma/tau from admittances
            # (second node for Advance 83). Gamma = (Y1-Y2)/(Y1+Y2),
            # numerator order opposite the eta form; copying eta
            # order into Y gives exactly -Gamma. tau = 2*Y1/(Y1+Y2)
            # (2*Y2 is the reverse tau). Identity, not measurement.
            "y1": 1 / eta1, "y2": 1 / eta2,
            "gamma_from_admittance": (1 / eta1 - 1 / eta2)
            / (1 / eta1 + 1 / eta2),
            "tau_from_admittance": 2 * (1 / eta1)
            / (1 / eta1 + 1 / eta2),
            # Exercise AE (Advance 90): Gamma/tau from refractive
            # indices (second node for Advance 89). At equal mu_r
            # (mu_r = 1 for every cited point here), N = sqrt(eps'
            # - j eps''), eta = eta0/N, so Gamma = (N1-N2)/(N1+N2),
            # numerator order matching the Y form, opposite the eta
            # form; copying eta order into N gives exactly -Gamma.
            # tau = 2*N1/(N1+N2) (2*N2 is the reverse tau). With
            # unequal mu_r the N form alone is wrong; use eta/Y.
            # Identity, not measurement.
            "n1": cmath.sqrt(complex(
                eps1, -sigma1 / (2 * math.pi * frequency_hz * EPS0))),
            "n2": cmath.sqrt(complex(
                eps2, -sigma2 / (2 * math.pi * frequency_hz * EPS0))),
            "gamma_from_refractive_index": (
                cmath.sqrt(complex(
                    eps1, -sigma1 / (2 * math.pi * frequency_hz * EPS0)))
                - cmath.sqrt(complex(
                    eps2, -sigma2 / (2 * math.pi * frequency_hz * EPS0))))
            / (cmath.sqrt(complex(
                    eps1, -sigma1 / (2 * math.pi * frequency_hz * EPS0)))
               + cmath.sqrt(complex(
                    eps2, -sigma2 / (2 * math.pi * frequency_hz * EPS0)))),
            "tau_from_refractive_index": 2 * cmath.sqrt(complex(
                eps1, -sigma1 / (2 * math.pi * frequency_hz * EPS0)))
            / (cmath.sqrt(complex(
                    eps1, -sigma1 / (2 * math.pi * frequency_hz * EPS0)))
               + cmath.sqrt(complex(
                    eps2, -sigma2 / (2 * math.pi * frequency_hz * EPS0))))}


# Exercise F (Advance 15): grade an interface-Gamma report by signature.
# Reference is fat->muscle at the cited 2.45 GHz points (Moqadam &
# Kazemi 2023 Table 2: fat eps' 5.28, sigma 0.11; muscle eps' 52.7,
# sigma 1.74). Wrong-method signatures are diagnostics recomputed from
# those cited points, not data. Absolute tolerances (Gamma components
# 0.001, reflected power 0.15 percentage points) separate the close
# magnitude-only and lossless signatures; a report between them, or a
# mixed triple, is UNKNOWN: log both input sets, never force a
# diagnosis. Blood 5.8 GHz stays UNAVAILABLE and is not graded.
GAMMA_SIGNATURES = [
    ("CORRECT", -0.522414, 0.015634, 27.32),
    ("DIRECTION_FLIPPED", 0.522414, -0.015634, 27.32),
    ("MAGNITUDE_ONLY_ETA", -0.522239, 0.0, 27.27),
    ("LOSSLESS_ETA", -0.519148, 0.0, 26.95),
    ("FIELD_AS_POWER", -0.522414, 0.015634, 52.26),
]


def grade_gamma(gamma_real, gamma_imag, reflected_power_percent,
                gamma_tol=0.001, power_tol=0.15):
    """Return the signature name matching a reported (Re Gamma,
    Im Gamma, reflected power %) triple within the absolute
    tolerances on every field, else UNKNOWN_LOG_BOTH_INPUT_SETS."""
    for name, re, im, power in GAMMA_SIGNATURES:
        if (abs(gamma_real - re) <= gamma_tol
                and abs(gamma_imag - im) <= gamma_tol
                and abs(reflected_power_percent - power) <= power_tol):
            return name
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"


# Exercise H (Advance 21): grade a transmission-coefficient report by
# signature. Reference is fat->muscle at the cited 2.45 GHz points
# (Moqadam & Kazemi 2023 Table 2: fat eps' 5.28, sigma 0.11; muscle
# eps' 52.7, sigma 1.74); third field is the reported transmitted
# Poynting ratio in percent (Advance 17 definition, distinct from
# the 1-|Gamma|^2 crossing convention). Wrong-method signatures are
# diagnostics recomputed from those cited points, not data. Absolute
# tolerances (tau components 0.001, power 0.10 percentage points)
# separate CORRECT (72.45%) from MIXED_POWER_DEFINITIONS (72.68%
# crossing reported as Poynting); magnitude-only tau is separated by
# Im tau = 0 vs +0.015634. A report between signatures, or a mixed
# triple, is UNKNOWN: log both input sets, never force a diagnosis.
# Blood 5.8 GHz stays UNAVAILABLE and is not graded.
TAU_SIGNATURES = [
    ("CORRECT", 0.477586, 0.015634, 72.45),
    ("NEGATED_TAU", -0.477586, -0.015634, 72.45),
    ("SIGN_ERROR_1_MINUS_GAMMA", 1.522414, -0.015634, 72.45),
    ("TAU_SQUARED_AS_POWER", 0.477586, 0.015634, 22.83),
    ("TAU_MAGNITUDE_AS_POWER", 0.477586, 0.015634, 47.78),
    ("MAGNITUDE_ONLY_TAU", 0.477761, 0.0, 72.42),
    ("MIXED_POWER_DEFINITIONS", 0.477586, 0.015634, 72.68),
]


def grade_tau(tau_real, tau_imag, transmitted_poynting_percent,
              tau_tol=0.001, power_tol=0.10):
    """Return the signature name matching a reported (Re tau, Im tau,
    transmitted Poynting %) triple within the absolute tolerances on
    every field, else UNKNOWN_LOG_BOTH_INPUT_SETS."""
    for name, re, im, power in TAU_SIGNATURES:
        if (abs(tau_real - re) <= tau_tol
                and abs(tau_imag - im) <= tau_tol
                and abs(transmitted_poynting_percent - power) <= power_tol):
            return name
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"


# Exercise J (Advance 27): grade a return-loss / VSWR / mismatch-loss
# report by signature. Reference is fat <-> muscle at the cited
# 2.45 GHz points (Moqadam & Kazemi 2023 Table 2: fat eps' 5.28,
# sigma 0.11; muscle eps' 52.7, sigma 1.74), direction-symmetric.
# Wrong-method signatures are diagnostics recomputed from those cited
# points (Advance 26), not data. Absolute tolerances (VSWR 0.002,
# dB fields 0.05) separate CORRECT (3.190) from MAGNITUDE_ONLY_ETA
# (3.186, whose RL even rounds to the correct 5.64 dB); a mixed or
# averaged triple is UNKNOWN: log both input sets, never force a
# diagnosis. Ordering claims and same-medium RL = inf are not
# triple-gradable here. Blood 5.8 GHz stays UNAVAILABLE, not graded.
RETURN_LOSS_SIGNATURES = [
    ("CORRECT", 3.190, 5.64, 1.39),
    ("INVERTED_VSWR", 0.314, 5.64, 1.39),
    ("POWER_RATIO_VSWR", 1.752, 5.64, 1.39),
    ("HALF_RETURN_LOSS_10LOG_FIELD", 3.190, 2.82, 1.39),
    ("DOUBLE_RETURN_LOSS_20LOG_POWER", 3.190, 11.27, 1.39),
    ("SIGN_DROPPED_RETURN_LOSS", 3.190, -5.64, 1.39),
    ("SIGN_DROPPED_MISMATCH_LOSS", 3.190, 5.64, -1.39),
    ("RETURN_LOSS_AS_MISMATCH_LOSS", 3.190, 5.64, 5.64),
    ("DOUBLE_MISMATCH_LOSS", 3.190, 5.64, 2.77),
    ("TAU_AS_GAMMA", 2.830, 6.41, 1.13),
    ("LOSSLESS_ETA", 3.159, 5.69, 1.36),
    ("MAGNITUDE_ONLY_ETA", 3.186, 5.64, 1.38),
]


def grade_return_loss(vswr, return_loss_db, mismatch_loss_db,
                      vswr_tol=0.002, db_tol=0.05):
    """Return the signature name matching a reported (VSWR, return
    loss dB, mismatch loss dB) triple within the absolute tolerances
    on every field, else UNKNOWN_LOG_BOTH_INPUT_SETS."""
    for name, v, rl, ml in RETURN_LOSS_SIGNATURES:
        if (abs(vswr - v) <= vswr_tol
                and abs(return_loss_db - rl) <= db_tol
                and abs(mismatch_loss_db - ml) <= db_tol):
            return name
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"


# Exercise L (Advance 33): grade a Gamma/eta phase report by
# signature. Reference is fat->muscle at the cited 2.45 GHz points
# (Moqadam & Kazemi 2023 Table 2: fat eps' 5.28, sigma 0.11; muscle
# eps' 52.7, sigma 1.74), e^(jwt) convention, phases in degrees in
# (-180, 180]. Wrong-method signatures are diagnostics recomputed
# from those cited points (Advance 32), not data. The eta fields
# separate QUADRANT_LOSS_ATAN (eta order unchanged) from
# DIRECTION_FLIPPED (eta order swapped) even though both report
# Gamma phase -1.71 deg; magnitude-only and lossless eta share one
# signature (180, 0, 0) and cannot be told apart by phase alone.
# Absolute tolerance 0.10 deg on every field; a mixed, averaged, or
# near-miss triple is UNKNOWN: log both input sets, never force a
# diagnosis. Same-medium Gamma phase is undefined (nan), not
# triple-gradable here. Blood 5.8 GHz stays UNAVAILABLE, not graded.
PHASE_SIGNATURES = [
    ("CORRECT", 178.29, 4.35, 6.81),
    ("QUADRANT_LOSS_ATAN", -1.71, 4.35, 6.81),
    ("DIRECTION_FLIPPED", -1.71, 6.81, 4.35),
    ("MAGNITUDE_ONLY_OR_LOSSLESS_ETA", 180.00, 0.00, 0.00),
    ("DROPPED_HALF_ETA_PHASE", 178.29, 8.69, 13.62),
    ("RADIANS_AS_DEGREES", 3.112, 0.076, 0.119),
    ("OPPOSITE_CONVENTION_NEGATED", -178.29, -4.35, -6.81),
    ("UNWRAPPED_PHASE", -181.71, 4.35, 6.81),
    ("TAU_PHASE_AS_GAMMA", 1.87, 4.35, 6.81),
]


def grade_phase(gamma_phase_deg, eta1_phase_deg, eta2_phase_deg,
                tol_deg=0.10):
    """Return the signature name matching a reported (Gamma phase,
    eta1 phase, eta2 phase) degree triple for fat->muscle within
    tol_deg on every field, else UNKNOWN_LOG_BOTH_INPUT_SETS.
    A nan Gamma phase (same medium, undefined) never matches."""
    for name, g, e1, e2 in PHASE_SIGNATURES:
        if (abs(gamma_phase_deg - g) <= tol_deg
                and abs(eta1_phase_deg - e1) <= tol_deg
                and abs(eta2_phase_deg - e2) <= tol_deg):
            return name
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"


# Exercise N (Advance 39): grade a beta / phase-velocity report by
# signature. Reference is muscle at the cited 2.45 GHz point (Moqadam
# & Kazemi 2023 Table 2: eps' 52.7, sigma 1.74 S/m); fields are
# (beta rad/m, vp Mm/s, slowing factor c/vp). Wrong-method signatures
# are diagnostics recomputed from that cited point (Advance 38), not
# data. The vp/slowing pair separates MISSING_2PI_VP, INVERTED_SLOWING
# and SLOWING_AS_VP, which all report the correct beta; LOSSLESS_BETA
# (372.76, low) and MAGNITUDE_BETA (378.11, high) bracket CORRECT
# (375.45). Absolute tolerances (beta 0.50 rad/m, vp 0.05 Mm/s,
# slowing 0.010) stay far below those 2.69/2.66 rad/m gaps; a mixed,
# averaged, or near-miss triple is UNKNOWN: log both input sets,
# never force a diagnosis. Group velocity is UNAVAILABLE from a
# single cited point and is not graded. Blood 5.8 GHz stays
# UNAVAILABLE, not graded.
BETA_SIGNATURES = [
    ("CORRECT", 375.45, 41.00, 7.312),
    ("ALPHA_AS_BETA", 44.83, 343.41, 0.873),
    ("LOSSLESS_BETA", 372.76, 41.30, 7.259),
    ("MAGNITUDE_BETA", 378.11, 40.71, 7.364),
    ("NO_SQRT_EPS_PRIME", 2706.05, 5.69, 52.700),
    ("SQRT_EPS_DOUBLE_PRIME", 183.46, 83.91, 3.573),
    ("ONE_OVER_LAMBDA", 59.75, 257.62, 1.164),
    ("FREE_SPACE_K0", 51.35, 299.79, 1.000),
    ("DEG_PER_MM_AS_BETA", 21.51, 715.61, 0.419),
    ("BETA_IN_DEGREES", 21511.51, 0.72, 418.934),
    ("MISSING_2PI_VP", 375.45, 6.53, 45.941),
    ("INVERTED_SLOWING", 375.45, 2192.02, 7.312),
    ("SLOWING_AS_VP", 375.45, 7.312, 7.312),
    ("WRONG_POINT_3GHZ_MIXED", 457.04, 33.68, 8.901),
]


def grade_beta(beta_rad_per_m, vp_mm_per_s, slowing_factor,
               beta_tol=0.50, vp_tol=0.05, slowing_tol=0.010):
    """Return the signature name matching a reported (beta rad/m,
    vp Mm/s, slowing factor) triple for muscle at 2.45 GHz within
    the absolute tolerances on every field, else
    UNKNOWN_LOG_BOTH_INPUT_SETS. A nan beta never matches."""
    for name, beta, vp, slow in BETA_SIGNATURES:
        if (abs(beta_rad_per_m - beta) <= beta_tol
                and abs(vp_mm_per_s - vp) <= vp_tol
                and abs(slowing_factor - slow) <= slowing_tol):
            return name
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"

# Exercise P (Advance 45): grade an attenuation-dB report by
# signature. Reference is muscle at the cited 2.45 GHz point
# (Moqadam & Kazemi 2023 Table 2: eps' 52.7, sigma 1.74 S/m);
# fields are (dB/m, half-power mm, 10 dB mm). Wrong-method
# signatures are diagnostics recomputed from that cited point
# (Advance 44), not data; distances in a wrong-rate signature
# are the ones that wrong rate implies. The distance pair
# separates the six correct-rate slips (sign, half-field, 3 dB
# near-miss, skin depth, 10/alpha, 1 dB-as-10 dB); HALF_RATE
# half-power 15.46 mm equals the half-field distance and only
# the rate field separates them. Absolute tolerances (dB/m
# 0.50, half-power 0.005 mm, 10 dB 0.05 mm) stay far below the
# 0.02 mm gap to THREE_DB_NEAR_MISS; a mixed, averaged, or
# near-miss triple is UNKNOWN: log both input sets, never force
# a diagnosis. Blood 5.8 GHz stays UNAVAILABLE, not graded.
ATTENUATION_SIGNATURES = [
    ("CORRECT", 389.35, 7.73, 25.68),
    ("HALF_RATE", 194.68, 15.46, 51.37),
    ("DOUBLE_RATE", 778.70, 3.87, 12.84),
    ("ALPHA_AS_DB", 44.83, 67.16, 223.09),
    ("DB_PER_CM_AS_DB_PER_M", 3.8935, 773.16, 2568.38),
    ("LN10_SLIP", 103.21, 29.17, 96.89),
    ("BETA_AS_ALPHA", 3261.09, 0.92, 3.07),
    ("SIGMA_AS_ALPHA", 15.11, 199.18, 661.66),
    ("WRONG_POINT_3GHZ", 481.68, 6.25, 20.76),
    ("WRONG_POINT_1_8GHZ", 297.32, 10.12, 33.63),
    ("SIGN_DROPPED_RATE", -389.35, 7.73, 25.68),
    ("HALF_FIELD_AS_HALF_POWER", 389.35, 15.46, 25.68),
    ("THREE_DB_NEAR_MISS", 389.35, 7.71, 25.68),
    ("SKIN_DEPTH_AS_HALF_POWER", 389.35, 22.31, 25.68),
    ("TEN_OVER_ALPHA_AS_TEN_DB", 389.35, 7.73, 223.09),
    ("ONE_DB_AS_TEN_DB", 389.35, 7.73, 2.57),
]


def grade_attenuation(db_per_m, half_power_mm, ten_db_mm,
                      db_tol=0.50, half_tol=0.005, ten_tol=0.05):
    """Return the signature name matching a reported (dB/m,
    half-power mm, 10 dB mm) triple for muscle at 2.45 GHz
    within the absolute tolerances on every field, else
    UNKNOWN_LOG_BOTH_INPUT_SETS. A nan rate never matches."""
    for name, dbm, half, ten in ATTENUATION_SIGNATURES:
        if (abs(db_per_m - dbm) <= db_tol
                and abs(half_power_mm - half) <= half_tol
                and abs(ten_db_mm - ten) <= ten_tol):
            return name
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"

# Exercise R (Advance 51): grade a loss-tangent report by
# signature. Reference is muscle at the cited 2.45 GHz point
# (Moqadam & Kazemi 2023 Table 2: eps' 52.7, sigma 1.74 S/m);
# fields are (tan delta, loss angle deg, Q). Wrong-method
# signatures are diagnostics recomputed from that cited point
# (Advance 50), not data; angle and Q in a wrong-tan signature
# are the ones that filed tan delta implies (atan, reciprocal),
# so a wrong tan beside the correct angle/Q is mixed and stays
# UNKNOWN. The full triple separates the near-miss pairs:
# DOUBLE_COUNT 0.4845 vs SQRT_TAN 0.4922, TAN_HALF_ANGLE 0.1194
# vs TAN_HALVED 0.1211, wrong-point 0.2499/0.2463 above CORRECT
# 0.2422. Absolute tolerances (tan 0.0005, angle 0.05 deg, Q
# 0.015) stay far below those gaps; a mixed, averaged, or
# near-miss triple is UNKNOWN: log both input sets, never force
# a diagnosis. Blood 5.8 GHz stays UNAVAILABLE, not graded.
LOSS_TANGENT_SIGNATURES = [
    ("CORRECT", 0.2422, 13.62, 4.128),
    ("SIGMA_OVER_EPS_PRIME", 0.0330, 1.89, 30.287),
    ("EPS_DOUBLE_PRIME_AS_TAN", 12.766, 85.52, 0.078),
    ("PERCENT_AS_RATIO", 24.2239, 87.64, 0.041),
    ("Q_AS_TAN", 4.128, 76.38, 0.242),
    ("DOUBLE_COUNT", 0.4845, 25.85, 2.064),
    ("SQRT_TAN", 0.4922, 26.21, 2.032),
    ("ANGLE_AS_TAN", 13.617, 85.80, 0.073),
    ("RADIANS_AS_TAN", 0.2377, 13.37, 4.208),
    ("TAN_HALF_ANGLE", 0.1194, 6.81, 8.376),
    ("TAN_HALVED", 0.1211, 6.91, 8.256),
    ("SIN_DELTA_AS_TAN", 0.2354, 13.25, 4.248),
    ("GHZ_AS_MHZ", 242.2389, 89.76, 0.004),
    ("WRONG_POINT_1_8GHZ", 0.2499, 14.03, 4.002),
    ("WRONG_POINT_3GHZ", 0.2463, 13.84, 4.060),
    ("SIGN_CARRIED", -0.2422, -13.62, -4.128),
    ("DB_AS_TAN", -6.1576, -80.78, -0.162),
]


def grade_loss_tangent(tan_delta, loss_angle_deg, quality_factor,
                       tan_tol=0.0005, angle_tol=0.05, q_tol=0.015):
    """Return the signature name matching a reported (tan delta,
    loss angle deg, Q) triple for muscle at 2.45 GHz within the
    absolute tolerances on every field, else
    UNKNOWN_LOG_BOTH_INPUT_SETS. A nan tan delta never matches."""
    for name, tan_d, angle, q in LOSS_TANGENT_SIGNATURES:
        if (abs(tan_delta - tan_d) <= tan_tol
                and abs(loss_angle_deg - angle) <= angle_tol
                and abs(quality_factor - q) <= q_tol):
            return name
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"


# Exercise T (Advance 57): grade a complex-refractive-index report
# by signature. Reference is muscle at the cited 2.45 GHz point
# (Moqadam & Kazemi 2023 Table 2: eps' 52.7, sigma 1.74 S/m);
# fields are (n', kappa, |N|). Wrong-method signatures are
# diagnostics recomputed from that cited point (Advance 56), not
# data; |N| in a wrong-part signature is the one the filed pair
# implies, sqrt(n'^2+kappa^2), so a wrong part beside the correct
# |N| is mixed and stays UNKNOWN (EPS_MAG_AS_MAGNITUDE excepted:
# |eps| filed as |N| beside the correct pair). The full triple
# separates the near-miss pairs: LOSSLESS_SQRT_EPS n' 7.2595 vs
# SIGMA_AS_EPS_PP 7.2605 on kappa (0 vs 0.1198), PARTS_SWAPPED and
# SIGN_FLIPPED sharing |N| 7.3637, WRONG_POINT_3GHZ kappa 0.8820
# only 0.0090 above CORRECT. Absolute tolerances (n' 0.002, kappa
# 0.002, |N| 0.002); a mixed, averaged, or near-miss triple is
# UNKNOWN: log both input sets, never force a diagnosis. Blood
# 5.8 GHz stays UNAVAILABLE, not graded.
REFRACTIVE_INDEX_SIGNATURES = [
    ("CORRECT", 7.3118, 0.8730, 7.3637),
    ("MAGNITUDE_AS_N", 7.3637, 0.8730, 7.4153),
    ("LOSSLESS_SQRT_EPS", 7.2595, 0.0, 7.2595),
    ("PARTS_SWAPPED", 0.8730, 7.3118, 7.3637),
    ("TAN_DELTA_AS_KAPPA", 7.3118, 0.2422, 7.3158),
    ("SIGMA_AS_KAPPA", 7.3118, 1.74, 7.5160),
    ("EPS_PP_AS_KAPPA", 7.3118, 12.766, 14.7117),
    ("SQRT_EPS_PP_AS_KAPPA", 7.3118, 3.5730, 8.1381),
    ("SIGMA_AS_EPS_PP", 7.2605, 0.1198, 7.2615),
    ("DOUBLE_COUNT", 7.4585, 1.7116, 7.6524),
    ("ALPHA_AS_KAPPA", 7.3118, 44.83, 45.4224),
    ("BETA_AS_N", 375.45, 0.8730, 375.4510),
    ("N_SQUARED_AS_N", 53.4621, 0.8730, 53.4692),
    ("EPS_MAG_AS_MAGNITUDE", 7.3118, 0.8730, 54.2242),
    ("RECIPROCAL_AS_N", 0.1368, 0.8730, 0.8837),
    ("GHZ_AS_MHZ", 80.0587, 79.7289, 112.9871),
    ("WRONG_POINT_1_8GHZ", 7.3738, 0.9074, 7.4294),
    ("WRONG_POINT_3GHZ", 7.2690, 0.8820, 7.3223),
    ("SIGN_FLIPPED", 7.3118, -0.8730, 7.3637),
]


def grade_refractive_index(n_prime, kappa, magnitude,
                           n_tol=0.002, kappa_tol=0.002, mag_tol=0.002):
    """Return the signature name matching a reported (n', kappa,
    |N|) triple for muscle at 2.45 GHz within the absolute
    tolerances on every field, else UNKNOWN_LOG_BOTH_INPUT_SETS.
    A nan n' never matches."""
    for name, n_p, kap, mag in REFRACTIVE_INDEX_SIGNATURES:
        if (abs(n_prime - n_p) <= n_tol
                and abs(kappa - kap) <= kappa_tol
                and abs(magnitude - mag) <= mag_tol):
            return name
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"

# Exercise V (Advance 63): grade a propagation-constant report by
# signature. Reference is muscle at the cited 2.45 GHz point
# (Moqadam & Kazemi 2023 Table 2: eps' 52.7, sigma 1.74 S/m);
# fields are (alpha, beta, |gamma|, phase deg). Wrong-method
# signatures are diagnostics recomputed from that cited point
# (Advance 62), not data; |gamma|/phase in a wrong-part signature
# are the ones the filed pair implies, so a wrong part beside the
# correct |gamma| is mixed and stays UNKNOWN (scalar-sum,
# difference, phase-sign excepted: correct pair, wrong derived
# field). The full quadruple separates LOSSLESS (0, 372.76, +90)
# from SIGMA_AS_EPS_PP (6.15, 372.81, +89.05) on alpha/phase,
# PARTS_SWAPPED sharing |gamma| 378.11 at phase +6.81 (= eta
# phase), MAGNITUDE_AS_BETA phase within 0.05 deg of correct.
# Absolute tolerances (alpha/beta/|gamma| 0.05, phase 0.05 deg);
# mixed/averaged/near-miss is UNKNOWN: log both input sets, never
# force a diagnosis. Blood 5.8 GHz stays UNAVAILABLE, not graded.
PROPAGATION_CONSTANT_SIGNATURES = [
    ("CORRECT", 44.83, 375.45, 378.11, 83.19),
    ("SCALAR_SUM_MAGNITUDE", 44.83, 375.45, 420.27, 83.19),
    ("DIFFERENCE_MAGNITUDE", 44.83, 375.45, 330.62, 83.19),
    ("PARTS_SWAPPED", 375.45, 44.83, 378.11, 6.81),
    ("MAGNITUDE_AS_ALPHA", 378.11, 375.45, 532.85, 44.80),
    ("MAGNITUDE_AS_BETA", 44.83, 378.11, 380.76, 83.24),
    ("LOSSLESS", 0.0, 372.76, 372.76, 90.0),
    ("SIGMA_AS_EPS_PP", 6.15, 372.81, 372.86, 89.05),
    ("DOUBLE_COUNT", 87.89, 382.98, 392.94, 77.08),
    ("DB_PER_M_AS_ALPHA", 389.35, 375.45, 540.88, 43.96),
    ("N_AS_GAMMA", 7.3118, -0.8730, 7.3637, -6.81),
    ("PER_MM_RATES", 0.0448, 0.3754, 0.3781, 83.19),
    ("GHZ_AS_MHZ", 4.09, 4.11, 5.80, 45.12),
    ("WRONG_POINT_1_8GHZ", 34.23, 278.18, 280.28, 82.98),
    ("WRONG_POINT_3GHZ", 55.46, 457.04, 460.39, 83.08),
    ("PHASE_SIGN_FLIPPED", 44.83, 375.45, 378.11, -83.19),
    ("GAMMA_SQUARED_AS_GAMMA", -138950.82, 33659.30, 142969.50, 166.38),
]


def grade_propagation_constant(alpha, beta, magnitude, phase_deg,
                               part_tol=0.05, mag_tol=0.05,
                               phase_tol=0.05):
    """Return the signature name matching a reported (alpha, beta,
    |gamma|, phase deg) quadruple for muscle at 2.45 GHz within
    the absolute tolerances on every field, else
    UNKNOWN_LOG_BOTH_INPUT_SETS. A nan field never matches."""
    for name, a, b, mag, phase in PROPAGATION_CONSTANT_SIGNATURES:
        if (abs(alpha - a) <= part_tol
                and abs(beta - b) <= part_tol
                and abs(magnitude - mag) <= mag_tol
                and abs(phase_deg - phase) <= phase_tol):
            return name
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"

# Exercise X (Advance 69): grade a reported complex-permittivity
# quadruple (eps real, eps imag, |eps|, phase deg) for cited muscle
# 2.45 GHz against the Advance 68 signatures. Imag is negative
# (eps = eps' - j*eps'' under e^(jwt)); scalar-sum/difference and
# phase-sign/radians signatures keep the correct pair with a wrong
# derived field, every other signature carries the |eps|/phase its
# filed pair implies, so a wrong part beside correct |eps| is mixed
# and stays UNKNOWN. Near pairs: LOSSLESS (52.70, 0, 0 deg) vs
# TAN_DELTA_AS_EPS_PP (52.70, -0.2422, -0.26 deg) vs SIGMA_AS_EPS_PP
# (-1.74, -1.89 deg) separate on imag/phase though |eps| agrees to
# 0.03; PARTS_SWAPPED shares |eps| 54.22 with CORRECT.
# Absolute tolerances (parts/|eps| 0.05, phase 0.05 deg);
# mixed/averaged/near-miss is UNKNOWN: log both input sets, never
# force a diagnosis. Blood 5.8 GHz stays UNAVAILABLE, not graded.
COMPLEX_PERMITTIVITY_SIGNATURES = [
    ("CORRECT", 52.70, -12.766, 54.22, -13.62),
    ("SCALAR_SUM_MAGNITUDE", 52.70, -12.766, 65.47, -13.62),
    ("DIFFERENCE_MAGNITUDE", 52.70, -12.766, 39.93, -13.62),
    ("SIGMA_AS_EPS_PP", 52.70, -1.74, 52.73, -1.89),
    ("LOSSLESS", 52.70, 0.0, 52.70, 0.0),
    ("DOUBLE_COUNT", 52.70, -25.532, 58.56, -25.85),
    ("PARTS_SWAPPED", 12.766, -52.70, 54.22, -76.38),
    ("PHASE_SIGN_FLIPPED", 52.70, -12.766, 54.22, 13.62),
    ("RADIANS_AS_DEGREES", 52.70, -12.766, 54.22, -0.2377),
    ("TAN_DELTA_AS_EPS_PP", 52.70, -0.2422, 52.70, -0.26),
    ("N_AS_EPS", 7.3118, -0.8730, 7.3637, -6.81),
    ("EPS_SQUARED_AS_EPS", 2614.32, -1345.54, 2940.26, -27.23),
    ("ABSOLUTE_PERMITTIVITY", 4.6662e-10, -1.1302e-10, 4.8011e-10, -13.62),
    ("GHZ_AS_MHZ", 52.70, -12765.99, 12766.10, -89.76),
    ("WRONG_POINT_1_8GHZ", 53.55, -13.382, 55.20, -14.03),
    ("WRONG_POINT_3GHZ", 52.06, -12.822, 53.62, -13.84),
]


def grade_complex_permittivity(eps_real, eps_imag, magnitude, phase_deg,
                               part_tol=0.05, mag_tol=0.05,
                               phase_tol=0.05):
    """Return the signature name matching a reported (eps real,
    eps imag, |eps|, phase deg) quadruple for muscle at 2.45 GHz
    within the absolute tolerances on every field, else
    UNKNOWN_LOG_BOTH_INPUT_SETS. A nan field never matches."""
    for name, re, im, mag, phase in COMPLEX_PERMITTIVITY_SIGNATURES:
        if (abs(eps_real - re) <= part_tol
                and abs(eps_imag - im) <= part_tol
                and abs(magnitude - mag) <= mag_tol
                and abs(phase_deg - phase) <= phase_tol):
            return name
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"

# Exercise Z (Advance 75): grade an intrinsic-impedance report
# (eta real ohm, eta imag ohm, |eta| ohm, phase deg) for cited
# muscle 2.45 GHz (eta = eta0/sqrt(eps), e^(jwt), Im > 0).
# Scalar-sum/difference, dropped-half, phase-sign and radians
# signatures keep the correct pair with a wrong derived field;
# every other signature carries the |eta|/phase its filed pair
# implies, so a wrong part beside correct |eta| is mixed and stays
# UNKNOWN. Near trio: MAGNITUDE_ONLY (51.16, 0, 0 deg) vs LOSSLESS
# (51.90, 0, 0 deg) vs TAN_DELTA_AS_EPS_PP (51.89, 0.12, +0.13 deg)
# vs SIGMA_AS_EPS_PP (51.87, 0.86, +0.95 deg) separate on imag/phase;
# PARTS_SWAPPED shares |eta| 51.16 with CORRECT at +38.19 deg.
# Absolute tolerances parts/|eta| 0.05 ohm, phase 0.05 deg, except a
# signature field under 0.5 (tan-delta imag, admittance) uses
# 0.005 so a zero report cannot grade as admittance.
# Mixed/averaged/near-miss is UNKNOWN: log both input sets, never
# force a diagnosis. Blood 5.8 GHz stays UNAVAILABLE, not graded.
INTRINSIC_IMPEDANCE_SIGNATURES = [
    ("CORRECT", 50.80, 6.07, 51.16, 6.81),
    ("SCALAR_SUM_MAGNITUDE", 50.80, 6.07, 56.86, 6.81),
    ("DIFFERENCE_MAGNITUDE", 50.80, 6.07, 44.73, 6.81),
    ("MAGNITUDE_ONLY", 51.16, 0.0, 51.16, 0.0),
    ("LOSSLESS", 51.90, 0.0, 51.90, 0.0),
    ("SIGMA_AS_EPS_PP", 51.87, 0.86, 51.88, 0.95),
    ("TAN_DELTA_AS_EPS_PP", 51.89, 0.12, 51.89, 0.13),
    ("DOUBLE_COUNT", 47.98, 11.01, 49.23, 12.92),
    ("MISSING_ROOT_EPS_PRIME", 7.15, 0.0, 7.15, 0.0),
    ("MISSING_ROOT_ABS_EPS", 6.95, 0.0, 6.95, 0.0),
    ("PARTS_SWAPPED", 40.21, 31.63, 51.16, 38.19),
    ("DROPPED_HALF_PHASE", 50.80, 6.07, 51.16, 13.62),
    ("PHASE_SIGN_FLIPPED", 50.80, 6.07, 51.16, -6.81),
    ("RADIANS_AS_DEGREES", 50.80, 6.07, 51.16, 0.1188),
    ("INVERTED_ROOT", 2754.57, -328.88, 2774.13, -6.81),
    ("ADMITTANCE_AS_ETA", 0.0194, -0.0023, 0.0195, -6.81),
    ("GHZ_AS_MHZ", 2.36, 2.35, 3.33, 44.88),
    ("WRONG_POINT_1_8GHZ", 50.33, 6.19, 50.71, 7.02),
    ("WRONG_POINT_3GHZ", 51.08, 6.20, 51.45, 6.92),
]


def grade_intrinsic_impedance(eta_real, eta_imag, magnitude, phase_deg,
                              part_tol=0.05, mag_tol=0.05,
                              phase_tol=0.05):
    """Return the signature name matching a reported (eta real,
    eta imag, |eta|, phase deg) quadruple for muscle at 2.45 GHz
    within the absolute tolerances on every field, else
    UNKNOWN_LOG_BOTH_INPUT_SETS. A nan field never matches."""
    def tol(base, sig):
        return base if abs(sig) >= 0.5 else min(base, 0.005)
    for name, re, im, mag, phase in INTRINSIC_IMPEDANCE_SIGNATURES:
        if (abs(eta_real - re) <= tol(part_tol, re)
                and abs(eta_imag - im) <= tol(part_tol, im)
                and abs(magnitude - mag) <= tol(mag_tol, mag)
                and abs(phase_deg - phase) <= phase_tol):
            return name
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"


# Exercise AB (Advance 81): grade an intrinsic-admittance report
# (G mS, B mS, |Y| mS, phase deg) for cited muscle 2.45 GHz
# (Y = 1/eta = sqrt(eps)/eta0, e^(jwt), B <= 0). Scalar-sum/
# difference, dropped-half and radians signatures keep the correct
# pair with a wrong derived field; every other signature carries
# the |Y|/phase its filed pair implies, so a wrong pair beside
# correct |Y| is mixed and stays UNKNOWN. RECIPROCAL_PARTS is the
# termwise 1/Re(eta) + j/Im(eta) = 19.69 + j164.88 mS. Near
# cluster: MAGNITUDE_ONLY (19.55, 0, 0 deg) vs LOSSLESS (19.27, 0,
# 0 deg) vs TAN_DELTA_AS_EPS_PP (19.27, -0.04, -0.13 deg) vs
# SIGMA_AS_EPS_PP (19.27, -0.32, -0.95 deg) separate on B/phase;
# PARTS_SWAPPED shares |Y| 19.55 mS with CORRECT at -38.19 deg.
# Absolute tolerances parts/|Y| 0.05 mS, phase 0.05 deg, except a
# signature field under 0.5 mS (tan-delta B) uses 0.005 mS so a
# zero B cannot grade as tan-delta-as-eps''. Mixed/averaged/
# near-miss is UNKNOWN: log both input sets, never force a
# diagnosis. Blood 5.8 GHz stays UNAVAILABLE, not graded.
INTRINSIC_ADMITTANCE_SIGNATURES = [
    ("CORRECT", 19.41, -2.32, 19.55, -6.81),
    ("SCALAR_SUM_MAGNITUDE", 19.41, -2.32, 17.09, -6.81),
    ("DIFFERENCE_MAGNITUDE", 19.41, -2.32, 21.73, -6.81),
    ("RECIPROCAL_PARTS", 19.69, 164.88, 166.05, 83.19),
    ("MAGNITUDE_ONLY", 19.55, 0.0, 19.55, 0.0),
    ("LOSSLESS", 19.27, 0.0, 19.27, 0.0),
    ("SIGMA_AS_EPS_PP", 19.27, -0.32, 19.27, -0.95),
    ("TAN_DELTA_AS_EPS_PP", 19.27, -0.04, 19.27, -0.13),
    ("DOUBLE_COUNT", 19.80, -4.54, 20.31, -12.92),
    ("PARTS_SWAPPED", 15.36, -12.09, 19.55, -38.19),
    ("DROPPED_HALF_PHASE", 19.41, -2.32, 19.55, -13.62),
    ("PHASE_SIGN_FLIPPED", 19.41, 2.32, 19.55, 6.81),
    ("RADIANS_AS_DEGREES", 19.41, -2.32, 19.55, -0.1188),
    ("MISSING_ROOT", 139.89, -33.89, 143.93, -13.62),
    ("ETA_AS_Y", 50.80, 6.07, 51.16, 6.81),
    ("GHZ_AS_MHZ", 212.51, -211.63, 299.92, -44.88),
    ("WRONG_POINT_1_8GHZ", 19.57, -2.41, 19.72, -7.02),
    ("WRONG_POINT_3GHZ", 19.29, -2.34, 19.44, -6.92),
]


def grade_intrinsic_admittance(y_real_ms, y_imag_ms, magnitude_ms,
                               phase_deg, part_tol=0.05, mag_tol=0.05,
                               phase_tol=0.05):
    """Return the signature name matching a reported (G mS, B mS,
    |Y| mS, phase deg) quadruple for muscle at 2.45 GHz within the
    absolute tolerances on every field, else
    UNKNOWN_LOG_BOTH_INPUT_SETS. A nan field never matches."""
    def tol(base, sig):
        return base if abs(sig) >= 0.5 else min(base, 0.005)
    for name, re, im, mag, phase in INTRINSIC_ADMITTANCE_SIGNATURES:
        if (abs(y_real_ms - re) <= tol(part_tol, re) + 1e-9
                and abs(y_imag_ms - im) <= tol(part_tol, im) + 1e-9
                and abs(magnitude_ms - mag) <= tol(mag_tol, mag) + 1e-9
                and abs(phase_deg - phase) <= phase_tol + 1e-9):
            return name
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"


# Exercise AD (Advance 87): grade a Gamma-from-admittances report
# (Re Gamma, Im Gamma, reflected %, phase deg) for cited fat->muscle
# 2.45 GHz, Gamma = (Y1-Y2)/(Y1+Y2), e^(jwt). Signatures are the
# Advance 86 troubleshooting values recomputed from the cited
# points. ATAN_QUADRANT_LOSS / RADIANS_AS_DEGREES / FIELD_AS_POWER
# keep the correct pair with one wrong derived field; every other
# signature carries the reflected %/phase its filed pair implies,
# so a wrong pair beside correct derived fields is mixed and stays
# UNKNOWN. Near cluster on-axis: MAGNITUDE_Y_ONLY (-0.522239, 0,
# 180 deg) vs G_ONLY (-0.520711, 0, 180) vs LOSSLESS (-0.519148, 0,
# 180) vs SIGMA_AS_EPS_PP (-0.519211, +0.002223, 179.75) separate
# on Re/Im Gamma. Absolute tolerances parts 0.0005, reflected
# 0.05 pp, phase 0.05 deg. Mixed/averaged/near-miss/nan is
# UNKNOWN: log both input sets, never force a diagnosis. Blood
# 5.8 GHz stays UNAVAILABLE, not graded.
GAMMA_FROM_ADMITTANCE_SIGNATURES = [
    ("CORRECT", -0.522414, 0.015634, 27.32, 178.29),
    ("ETA_ORDER_COPY", 0.522414, -0.015634, 27.32, -1.71),
    ("MAGNITUDE_Y_ONLY", -0.522239, 0.0, 27.27, 180.0),
    ("G_ONLY", -0.520711, 0.0, 27.11, 180.0),
    ("B_ONLY", -0.665859, 0.0, 44.34, 180.0),
    ("LOSSLESS", -0.519148, 0.0, 26.95, 180.0),
    ("SIGMA_AS_EPS_PP", -0.519211, 0.002223, 26.96, 179.75),
    ("CONJUGATED", -0.522414, -0.015634, 27.32, -178.29),
    ("ATAN_QUADRANT_LOSS", -0.522414, 0.015634, 27.32, -1.71),
    ("RADIANS_AS_DEGREES", -0.522414, 0.015634, 27.32, 3.1117),
    ("RECIPROCAL_SUM_DIFFERENCE", -1.912476, -0.057234, 366.08, -178.29),
    ("FIELD_AS_POWER", -0.522414, 0.015634, 52.26, 178.29),
    ("TAU_AS_GAMMA", 0.477586, 0.015634, 22.83, 1.87),
    ("DIRECTION_AVERAGED", 0.0, 0.0, 0.0, 0.0),
    ("WRONG_INTERFACE_BLOOD_MUSCLE", 0.029891, -0.018041, 0.12, -31.11),
]


def grade_gamma_from_admittance(gamma_real, gamma_imag,
                                reflected_power_percent, phase_deg,
                                part_tol=0.0005, power_tol=0.05,
                                phase_tol=0.05):
    """Return the signature name matching a reported (Re Gamma,
    Im Gamma, reflected %, phase deg) quadruple for fat->muscle
    at 2.45 GHz within the absolute tolerances on every field,
    else UNKNOWN_LOG_BOTH_INPUT_SETS. A nan field never matches."""
    for name, re, im, power, phase in GAMMA_FROM_ADMITTANCE_SIGNATURES:
        if (abs(gamma_real - re) <= part_tol + 1e-9
                and abs(gamma_imag - im) <= part_tol + 1e-9
                and abs(reflected_power_percent - power) <= power_tol + 1e-9
                and abs(phase_deg - phase) <= phase_tol + 1e-9):
            return name
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"


# Exercise AF (Advance 93): grade a Gamma-from-refractive-indices
# report (Re Gamma, Im Gamma, reflected %, phase deg) for cited
# fat->muscle 2.45 GHz, Gamma = (N1-N2)/(N1+N2), mu_r = 1, e^(jwt).
# Signatures are the Advance 92 troubleshooting values recomputed
# from the cited points; at mu_r = 1 several repeat the Advance 87
# Y-form values exactly (identity check, not a second measurement).
# EPSILON_AS_N (root dropped, -0.821152 + j0.014029) is unique to
# the N form. ATAN_QUADRANT_LOSS / RADIANS_AS_DEGREES /
# FIELD_AS_POWER keep the correct pair with one wrong derived
# field; every other signature carries the reflected %/phase its
# filed pair implies, so a wrong pair beside correct derived
# fields is mixed and stays UNKNOWN. Near cluster on-axis:
# MAGNITUDE_N_ONLY (-0.522239, 0, 180 deg) vs N_PRIME_ONLY
# (-0.520711, 0, 180) vs LOSSLESS (-0.519148, 0, 180) vs
# SIGMA_AS_EPS_PP (-0.519211, +0.002223, 179.75) separate on
# Re/Im Gamma. Absolute tolerances parts 0.0005, reflected
# 0.05 pp, phase 0.05 deg. Mixed/averaged/near-miss/nan is
# UNKNOWN: log both input sets, never force a diagnosis. Blood
# 5.8 GHz stays UNAVAILABLE, not graded.
GAMMA_FROM_REFRACTIVE_INDEX_SIGNATURES = [
    ("CORRECT", -0.522414, 0.015634, 27.32, 178.29),
    ("ETA_ORDER_COPY", 0.522414, -0.015634, 27.32, -1.71),
    ("MAGNITUDE_N_ONLY", -0.522239, 0.0, 27.27, 180.0),
    ("N_PRIME_ONLY", -0.520711, 0.0, 27.11, 180.0),
    ("KAPPA_ONLY", -0.665859, 0.0, 44.34, 180.0),
    ("LOSSLESS", -0.519148, 0.0, 26.95, 180.0),
    ("SIGMA_AS_EPS_PP", -0.519211, 0.002223, 26.96, 179.75),
    ("EPSILON_AS_N", -0.821152, 0.014029, 67.45, 179.02),
    ("CONJUGATED", -0.522414, -0.015634, 27.32, -178.29),
    ("ATAN_QUADRANT_LOSS", -0.522414, 0.015634, 27.32, -1.71),
    ("RADIANS_AS_DEGREES", -0.522414, 0.015634, 27.32, 3.1117),
    ("RECIPROCAL_SUM_DIFFERENCE", -1.912476, -0.057234, 366.08, -178.29),
    ("FIELD_AS_POWER", -0.522414, 0.015634, 52.26, 178.29),
    ("TAU_AS_GAMMA", 0.477586, 0.015634, 22.83, 1.87),
    ("DIRECTION_AVERAGED", 0.0, 0.0, 0.0, 0.0),
    ("WRONG_INTERFACE_BLOOD_MUSCLE", 0.029891, -0.018041, 0.12, -31.11),
]


def grade_gamma_from_refractive_index(gamma_real, gamma_imag,
                                      reflected_power_percent, phase_deg,
                                      part_tol=0.0005, power_tol=0.05,
                                      phase_tol=0.05):
    """Return the signature name matching a reported (Re Gamma,
    Im Gamma, reflected %, phase deg) quadruple for fat->muscle
    at 2.45 GHz within the absolute tolerances on every field,
    else UNKNOWN_LOG_BOTH_INPUT_SETS. A nan field never matches."""
    for name, re, im, power, phase in GAMMA_FROM_REFRACTIVE_INDEX_SIGNATURES:
        if (abs(gamma_real - re) <= part_tol + 1e-9
                and abs(gamma_imag - im) <= part_tol + 1e-9
                and abs(reflected_power_percent - power) <= power_tol + 1e-9
                and abs(phase_deg - phase) <= phase_tol + 1e-9):
            return name
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"


# Exercise AH (Advance 99): grade an attenuation-per-wavelength
# report (Np/lambda, dB/lambda, field-left %, power-left %,
# delta/lambda) for cited muscle 2.45 GHz. Signatures are the
# Advance 98 troubleshooting values recomputed from the cited
# point; each carries the derived fields its filed alpha*lambda
# implies, except the one-field slips (HALF/DOUBLE/LN10 dB rate,
# FIELD_POWER_SWAPPED, HALF_WAVELENGTH_FIELD, LOST_AS_REMAINING,
# DELTA_INVERTED) which keep the correct alpha*lambda with one
# wrong derived field -- so a wrong alpha*lambda beside correct
# derived fields is mixed and stays UNKNOWN. Near pairs:
# LOSSLESS_LAMBDA 0.7556 vs CORRECT 0.7502 (0.72% high),
# SIGMA_AS_EPS_PP 0.1037 vs MISSING_2PI 0.1194, DOUBLE_COUNT
# 1.4419 vs TAN_DELTA_FOR_HALF 1.5220 separate only on the full
# quintuple. LOSSLESS delta/lambda is inf and matches only inf.
# Absolute tolerances: Np/lambda 0.0005, dB/lambda 0.05,
# field/power 0.05 pp, delta/lambda 0.005. Mixed/averaged/
# near-miss/nan is UNKNOWN: log both input sets, never force a
# diagnosis. Blood 5.8 GHz stays UNAVAILABLE, not graded.
ATTENUATION_PER_WAVELENGTH_SIGNATURES = [
    ("CORRECT", 0.7502, 6.52, 47.23, 22.31, 1.333),
    ("FREE_SPACE_LAMBDA", 5.4851, 47.64, 0.41, 0.00, 0.182),
    ("MISSING_2PI", 0.1194, 1.04, 88.75, 78.76, 8.376),
    ("TAN_DELTA_FOR_HALF", 1.5220, 13.22, 21.83, 4.76, 0.657),
    ("HALF_DB_RATE", 0.7502, 3.26, 47.23, 22.31, 1.333),
    ("DOUBLE_DB_RATE", 0.7502, 13.03, 47.23, 22.31, 1.333),
    ("LN10_DB_RATE", 0.7502, 1.73, 47.23, 22.31, 1.333),
    ("LOSSLESS_LAMBDA", 0.7556, 6.56, 46.97, 22.07, 1.323),
    ("SIGMA_AS_EPS_PP", 0.1037, 0.90, 90.15, 81.27, 9.643),
    ("DOUBLE_COUNT", 1.4419, 12.52, 23.65, 5.59, 0.694),
    ("PER_METRE_FILED", 44.8257, 389.35, 0.00, 0.00, 0.022),
    ("LAMBDA_MM_AS_M", 750.168, 6515.88, 0.00, 0.00, 0.001),
    ("FIELD_POWER_SWAPPED", 0.7502, 6.52, 22.31, 47.23, 1.333),
    ("HALF_WAVELENGTH_FIELD", 0.7502, 6.52, 68.72, 22.31, 1.333),
    ("LOST_AS_REMAINING", 0.7502, 6.52, 52.77, 77.69, 1.333),
    ("DELTA_INVERTED", 0.7502, 6.52, 47.23, 22.31, 0.750),
    ("WRONG_POINT_0_90_GHZ", 1.0423, 9.05, 35.26, 12.44, 0.959),
    ("WRONG_POINT_5_80_GHZ", 0.9725, 8.45, 37.81, 14.30, 1.028),
    ("GHZ_AS_MHZ", 6.2573, 54.35, 0.19, 0.00, 0.160),
    ("LOSSLESS", 0.0, 0.0, 100.0, 100.0, math.inf),
]


def _field_matches(value, signature, tol):
    if math.isinf(signature):
        return math.isinf(value) and (value > 0) == (signature > 0)
    return abs(value - signature) <= tol + 1e-9


def grade_attenuation_per_wavelength(np_per_lambda, db_per_lambda,
                                     field_left_percent,
                                     power_left_percent,
                                     delta_in_wavelengths,
                                     np_tol=0.0005, db_tol=0.05,
                                     percent_tol=0.05, delta_tol=0.005):
    """Return the signature name matching a reported (Np/lambda,
    dB/lambda, field-left %, power-left %, delta/lambda)
    quintuple for muscle at 2.45 GHz within the absolute
    tolerances on every field, else UNKNOWN_LOG_BOTH_INPUT_SETS.
    A nan field never matches; inf delta/lambda matches only inf."""
    reported = (np_per_lambda, db_per_lambda, field_left_percent,
                power_left_percent, delta_in_wavelengths)
    tolerances = (np_tol, db_tol, percent_tol, percent_tol, delta_tol)
    for signature in ATTENUATION_PER_WAVELENGTH_SIGNATURES:
        if all(_field_matches(value, sig, tol)
               for value, sig, tol in zip(reported, signature[1:],
                                          tolerances)):
            return signature[0]
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"


# Exercise AJ (Advance 105): grade a wavelength-in-medium report
# (lambda mm, lambda/2 mm, lambda/4 mm, compression, cycles/m,
# alpha Np/m) for cited muscle 2.45 GHz. Signatures are the
# Advance 104 troubleshooting values recomputed from the cited
# point; each carries the derived fields its filed lambda implies
# and the alpha its filed loss model implies, except the one-field
# slips (BETA_AS_CYCLES, COMPRESSION_INVERTED,
# COMPRESSION_CYCLES_SWAPPED) which keep the correct lambda set
# with one wrong derived field -- so a wrong lambda beside correct
# derived fields is mixed and stays UNKNOWN. Alpha is filed
# because LOSSLESS_LAMBDA 16.8558 beside SIGMA_AS_EPS_PP 16.8535
# mm separates only on alpha (0 beside 6.1529), never lambda
# alone. Absolute tolerances: lambda/half/quarter 0.01 mm,
# compression 0.005, cycles/m 0.05, alpha 0.05. Mixed/averaged/
# near-miss/nan is UNKNOWN: log both input sets, never force a
# diagnosis. Blood 5.8 GHz stays UNAVAILABLE, not graded.
WAVELENGTH_SIGNATURES = [
    ("CORRECT", 16.7352, 8.3676, 4.1838, 7.3118, 59.7542, 44.8257),
    ("FREE_SPACE_LAMBDA", 122.3643, 61.1821, 30.5911, 1.0000, 8.1723, 44.8257),
    ("MISSING_2PI", 2.6635, 1.3317, 0.6659, 45.9413, 375.4466, 44.8257),
    ("EXTRA_2PI", 105.1505, 52.5753, 26.2876, 1.1637, 9.5102, 44.8257),
    ("LOSSLESS_LAMBDA", 16.8558, 8.4279, 4.2139, 7.2595, 59.3268, 0.0000),
    ("SIGMA_AS_EPS_PP", 16.8535, 8.4268, 4.2134, 7.2605, 59.3348, 6.1529),
    ("DOUBLE_COUNT", 16.4060, 8.2030, 4.1015, 7.4585, 60.9534, 87.8875),
    ("MAGNITUDE_N", 16.6172, 8.3086, 4.1543, 7.3637, 60.1786, 44.8257),
    ("EPS_PRIME_AS_N", 2.3219, 1.1610, 0.5805, 52.7000, 430.6813, 44.8257),
    ("KAPPA_AS_N", 140.1693, 70.0847, 35.0423, 0.8730, 7.1342, 44.8257),
    ("HALF_AS_LAMBDA", 8.3676, 4.1838, 2.0919, 14.6236, 119.5084, 44.8257),
    ("QUARTER_AS_LAMBDA", 4.1838, 2.0919, 1.0460, 29.2471, 239.0167, 44.8257),
    ("DELTA_AS_LAMBDA", 22.3086, 11.1543, 5.5772, 5.4851, 44.8257, 44.8257),
    ("BETA_AS_CYCLES", 16.7352, 8.3676, 4.1838, 7.3118, 375.4466, 44.8257),
    ("COMPRESSION_INVERTED", 16.7352, 8.3676, 4.1838, 0.1368, 59.7542, 44.8257),
    ("COMPRESSION_CYCLES_SWAPPED", 16.7352, 8.3676, 4.1838, 59.7542, 7.3118, 44.8257),
    ("CM_AS_MM", 1.6735, 0.8368, 0.4184, 73.1178, 597.5418, 44.8257),
    ("LAMBDA_MM_AS_M", 16735.2296, 8367.6148, 4183.8074, 0.0073, 0.0598, 44.8257),
    ("WRONG_POINT_0_90_GHZ", 44.2812, 22.1406, 11.0703, 7.5224, 22.5830, 23.5380),
    ("WRONG_POINT_5_80_GHZ", 7.3337, 3.6668, 1.8334, 7.0481, 136.3568, 132.6135),
    ("WRONG_TISSUE_SKIN", 19.6595, 9.8297, 4.9149, 6.2242, 50.8660, 44.1846),
    ("WRONG_TISSUE_BLOOD", 15.8427, 7.9214, 3.9607, 7.7237, 63.1205, 61.9455),
    ("GHZ_AS_MHZ", 1528.4313, 764.2156, 382.1078, 80.0587, 0.6543, 4.0939),
]


def grade_wavelength_in_medium(lambda_mm, half_lambda_mm,
                               quarter_lambda_mm, compression,
                               cycles_per_metre, alpha_np_per_m,
                               lambda_tol=0.01, compression_tol=0.005,
                               cycles_tol=0.05, alpha_tol=0.05):
    """Return the signature name matching a reported (lambda mm,
    lambda/2 mm, lambda/4 mm, compression, cycles/m, alpha Np/m)
    sextuple for muscle at 2.45 GHz within the absolute tolerances
    on every field, else UNKNOWN_LOG_BOTH_INPUT_SETS. A nan field
    never matches."""
    reported = (lambda_mm, half_lambda_mm, quarter_lambda_mm,
                compression, cycles_per_metre, alpha_np_per_m)
    tolerances = (lambda_tol, lambda_tol, lambda_tol,
                  compression_tol, cycles_tol, alpha_tol)
    for signature in WAVELENGTH_SIGNATURES:
        if all(_field_matches(value, sig, tol)
               for value, sig, tol in zip(reported, signature[1:],
                                          tolerances)):
            return signature[0]
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"


# Exercise AL (Advance 111): grade a phase-delay report (delay
# ns/m, delay ps/mm, k0 rad/m, period T ns, delay per wavelength
# lambda/vp ns, alpha Np/m) for cited muscle 2.45 GHz. Signatures
# are the Advance 110 troubleshooting values recomputed from the
# cited point; each carries the fields its filed error implies,
# except the one-field slips (PER_WAVELENGTH_AS_PER_METRE,
# PERIOD_MISSING_2PI, PERIOD_EXTRA_2PI, BETA_AS_K0, CYCLES_AS_K0,
# PS_PER_CM_AS_NS_PER_M, PS_PER_MM_1000X) which keep the correct
# set with one wrong field -- so a wrong delay beside correct
# derived fields is mixed and stays UNKNOWN. Alpha is filed
# because LOSSLESS_DELAY 24.2150 beside SIGMA_AS_EPS_PP 24.2183
# ns/m separates only on alpha (0 beside 6.1529), never delay
# alone. Absolute tolerances: delay 0.01, k0 0.05, T/lambda-vp
# 0.005, alpha 0.05. Mixed/averaged/near-miss/nan is UNKNOWN:
# log both input sets, never force a diagnosis. Group delay and
# blood 5.8 GHz stay UNAVAILABLE, not graded.
PHASE_DELAY_SIGNATURES = [
    ("CORRECT", 24.3895, 24.3895, 51.3482, 0.4082, 0.4082, 44.8257),
    ("FREE_SPACE_DELAY", 3.3356, 3.3356, 51.3482, 0.4082, 0.4082, 44.8257),
    ("LOSSLESS_DELAY", 24.2150, 24.2150, 51.3482, 0.4082, 0.4082, 0.0000),
    ("SIGMA_AS_EPS_PP", 24.2183, 24.2183, 51.3482, 0.4082, 0.4082, 6.1529),
    ("MAGNITUDE_N", 24.5627, 24.5627, 51.3482, 0.4082, 0.4082, 44.8257),
    ("DOUBLE_COUNT", 24.8790, 24.8790, 51.3482, 0.4082, 0.4082, 87.8875),
    ("EPS_PRIME_AS_N", 175.7883, 175.7883, 51.3482, 0.4082, 0.4082, 44.8257),
    ("KAPPA_AS_N", 2.9119, 2.9119, 51.3482, 0.4082, 0.4082, 44.8257),
    ("INVERTED_N", 0.4562, 0.4562, 51.3482, 0.4082, 0.4082, 44.8257),
    ("PER_WAVELENGTH_AS_PER_METRE", 0.4082, 24.3895, 51.3482, 0.4082, 0.4082, 44.8257),
    ("PERIOD_MISSING_2PI", 24.3895, 24.3895, 51.3482, 0.0650, 0.4082, 44.8257),
    ("PERIOD_EXTRA_2PI", 24.3895, 24.3895, 51.3482, 2.5646, 0.4082, 44.8257),
    ("BETA_AS_K0", 24.3895, 24.3895, 375.4466, 0.4082, 0.4082, 44.8257),
    ("CYCLES_AS_K0", 24.3895, 24.3895, 8.1723, 0.4082, 0.4082, 44.8257),
    ("PS_PER_CM_AS_NS_PER_M", 243.8946, 24.3895, 51.3482, 0.4082, 0.4082, 44.8257),
    ("PS_PER_MM_1000X", 24.3895, 24389.4632, 51.3482, 0.4082, 0.4082, 44.8257),
    ("WRONG_POINT_0_90_GHZ", 25.0922, 25.0922, 18.8626, 1.1111, 1.1111, 23.5380),
    ("WRONG_POINT_5_80_GHZ", 23.5098, 23.5098, 121.5590, 0.1724, 0.1724, 132.6135),
    ("WRONG_TISSUE_SKIN", 20.7616, 20.7616, 51.3482, 0.4082, 0.4082, 44.1846),
    ("WRONG_TISSUE_BLOOD", 25.7634, 25.7634, 51.3482, 0.4082, 0.4082, 61.9455),
    ("GHZ_AS_MHZ", 267.0472, 267.0472, 0.0513, 408.1633, 408.1633, 4.0939),
]


def grade_phase_delay(delay_ns_per_m, delay_ps_per_mm,
                      k0_rad_per_m, period_ns,
                      delay_per_wavelength_ns, alpha_np_per_m,
                      delay_tol=0.01, k0_tol=0.05,
                      period_tol=0.005, alpha_tol=0.05):
    """Return the signature name matching a reported (delay ns/m,
    delay ps/mm, k0 rad/m, T ns, lambda/vp ns, alpha Np/m)
    sextuple for muscle at 2.45 GHz within the absolute
    tolerances on every field, else UNKNOWN_LOG_BOTH_INPUT_SETS.
    A nan field never matches."""
    reported = (delay_ns_per_m, delay_ps_per_mm, k0_rad_per_m,
                period_ns, delay_per_wavelength_ns, alpha_np_per_m)
    tolerances = (delay_tol, delay_tol, k0_tol,
                  period_tol, period_tol, alpha_tol)
    for signature in PHASE_DELAY_SIGNATURES:
        if all(_field_matches(value, sig, tol)
               for value, sig, tol in zip(reported, signature[1:],
                                          tolerances)):
            return signature[0]
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"


# Exercise AN (Advance 117): grade a charge-relaxation report by
# signature. Reference is the cited muscle 2.45 GHz point (Moqadam &
# Kazemi 2023 Table 2: eps' 52.7, sigma 1.74 S/m, extra tan delta 0).
# Each signature carries the (tau ps, omega*tau, formal f_r GHz)
# triple its filed error implies, except the one-field slips
# (OMEGA_TAU_INVERTED, FR_MISSING_2PI), which keep the correct set
# with one wrong field. GHZ_AS_MHZ leaves tau and formal f_r
# unmoved and collapses omega*tau 1000x. LOSSLESS is inf/inf/0.
CHARGE_RELAXATION_SIGNATURES = [
    ("CORRECT", 268.1699, 4.1282, 0.5935),
    ("EPS_PRIME_DROPPED", 5.0886, 0.0783, 31.2767),
    ("EPS_PP_FOR_EPS_PRIME", 64.9612, 1.0000, 2.4500),
    ("PERIOD_AS_TAU", 408.1633, 6.2832, 0.3899),
    ("TWO_PI_HIGH", 1684.9614, 25.9380, 0.0945),
    ("TWO_PI_LOW", 42.6806, 0.6570, 3.7290),
    ("DOUBLE_COUNT", 134.0850, 2.0641, 1.1870),
    ("SIGMA_AS_EPS_PP", 1967.5030, 30.2874, 0.0809),
    ("MAGNITUDE_EPS", 275.9259, 4.2475, 0.5768),
    ("SQRT_EPS_PRIME", 36.9407, 0.5687, 4.3084),
    ("EPS0_DROPPED", 30.2874, 0.4662, 5.2548),
    ("OMEGA_TAU_INVERTED", 268.1699, 0.2422, 0.5935),
    ("FR_MISSING_2PI", 268.1699, 4.1282, 3.7290),
    ("TAU_NS_DIGITS_AS_PS", 0.2682, 0.0041, 593.4854),
    ("TAU_PS_AS_NS", 268169.9412, 4128.1555, 0.0006),
    ("WRONG_POINT_0_90_GHZ", 518.3468, 2.9312, 0.3070),
    ("WRONG_POINT_5_80_GHZ", 86.5166, 3.1529, 1.8396),
    ("WRONG_TISSUE_FAT", 425.0010, 6.5424, 0.3745),
    ("WRONG_TISSUE_BONE", 258.8147, 3.9841, 0.6149),
    ("WRONG_TISSUE_BLOOD", 202.8794, 3.1231, 0.7845),
    ("GHZ_AS_MHZ", 268.1699, 0.0041, 0.5935),
    ("LOSSLESS", math.inf, math.inf, 0.0),
]


def grade_charge_relaxation(tau_ps, omega_tau, formal_fr_ghz,
                            tau_tol=0.05, omega_tau_tol=0.005,
                            fr_tol=0.005):
    """Return the signature name matching a reported (tau ps,
    omega*tau, formal f_r GHz) triple for muscle at 2.45 GHz
    within the absolute tolerances on every field, else
    UNKNOWN_LOG_BOTH_INPUT_SETS. A nan field never matches;
    inf matches only the LOSSLESS signature."""
    reported = (tau_ps, omega_tau, formal_fr_ghz)
    tolerances = (tau_tol, omega_tau_tol, fr_tol)
    for signature in CHARGE_RELAXATION_SIGNATURES:
        if all(_field_matches(value, sig, tol)
               for value, sig, tol in zip(reported, signature[1:],
                                          tolerances)):
            return signature[0]
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"

# Exercise AP (Advance 123): grade a conduction-vs-displacement
# report by signature. Reference is the cited muscle 2.45 GHz
# point (Moqadam & Kazemi 2023 Table 2: eps' 52.7, sigma 1.74
# S/m, extra tan delta 0). Each signature carries the
# (J_c, J_d, |J|, J_c/J_d, phase deg) quintuple its filed error
# implies, except the one-field slips (SCALAR_SUM, DIFFERENCE,
# PHASE_SWAPPED, RATIO_INVERTED). GHZ_AS_MHZ leaves J_c unmoved
# and collapses J_d 1000x. LOSSLESS is J_c 0, ratio 0, phase 90.
CONDUCTION_DISPLACEMENT_SIGNATURES = [
    ("CORRECT", 1.7400, 7.1830, 7.3907, 0.2422, 76.3830),
    ("SCALAR_SUM", 1.7400, 7.1830, 8.9230, 0.2422, 76.3830),
    ("DIFFERENCE", 1.7400, 7.1830, 5.4430, 0.2422, 76.3830),
    ("EPS_PRIME_DROPPED", 1.7400, 0.1363, 1.7453, 12.7660, 4.4790),
    ("EPS_PP_FOR_EPS_PRIME", 1.7400, 1.7400, 2.4607, 1.0000, 45.0000),
    ("MAGNITUDE_EPS", 1.7400, 7.3907, 7.5928, 0.2354, 76.7521),
    ("SQRT_EPS_PRIME", 1.7400, 0.9895, 2.0017, 1.7585, 29.6250),
    ("F_FOR_OMEGA", 1.7400, 1.1432, 2.0820, 1.5220, 33.3056),
    ("TWO_PI_TWICE", 1.7400, 45.1321, 45.1656, 0.0386, 87.7921),
    ("SIGMA_AS_EPS_PP", 0.2372, 7.1830, 7.1869, 0.0330, 88.1089),
    ("DOUBLE_COUNT", 3.4800, 7.1830, 7.9816, 0.4845, 64.1508),
    ("PHASE_SWAPPED", 1.7400, 7.1830, 7.3907, 0.2422, 13.6170),
    ("RATIO_INVERTED", 1.7400, 7.1830, 7.3907, 4.1282, 76.3830),
    ("WRONG_POINT_0_90_GHZ", 0.9400, 2.7553, 2.9112, 0.3412, 71.1624),
    ("WRONG_POINT_1_80_GHZ", 1.3400, 5.3624, 5.5273, 0.2499, 75.9698),
    ("WRONG_POINT_3_00_GHZ", 2.1400, 8.6887, 8.9483, 0.2463, 76.1636),
    ("WRONG_POINT_5_80_GHZ", 4.9620, 15.6446, 16.4126, 0.3172, 72.4025),
    ("WRONG_TISSUE_BLOOD", 2.5400, 7.9326, 8.3294, 0.3202, 72.2451),
    ("WRONG_TISSUE_SKIN", 1.4600, 5.1794, 5.3812, 0.2819, 74.2576),
    ("WRONG_TISSUE_BONE", 0.3900, 1.5538, 1.6020, 0.2510, 75.9101),
    ("WRONG_TISSUE_FAT", 0.1100, 0.7197, 0.7280, 0.1528, 81.3096),
    ("GHZ_AS_MHZ", 1.7400, 0.0072, 1.7400, 242.2389, 0.2365),
    ("LOSSLESS", 0.0000, 7.1830, 7.1830, 0.0000, 90.0000),
]


def grade_conduction_displacement(j_c, j_d, j_mag, ratio, phase_deg,
                                  current_tol=0.005, ratio_tol=0.0005,
                                  phase_tol=0.05):
    """Return the signature name matching a reported
    (J_c, J_d, |J|, J_c/J_d, phase deg) quintuple for muscle at
    2.45 GHz within the absolute tolerances on every field, else
    UNKNOWN_LOG_BOTH_INPUT_SETS. A nan field never matches."""
    reported = (j_c, j_d, j_mag, ratio, phase_deg)
    tolerances = (current_tol, current_tol, current_tol,
                  ratio_tol, phase_tol)
    for signature in CONDUCTION_DISPLACEMENT_SIGNATURES:
        if all(_field_matches(value, sig, tol)
               for value, sig, tol in zip(reported, signature[1:],
                                          tolerances)):
            return signature[0]
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"


def main():
    # Self-checks: vacuum case + hand-checked muscle 2.45 GHz real point
    vac = calculate(1.0e9, 1.0, 0.0)
    assert abs(vac["wavelength_in_medium_m"] - C0 / 1.0e9) < 1e-9
    m = calculate(2.45e9, 52.7, 1.74)
    assert abs(m["eps_double_prime"] - 12.765992) < 1e-5, m
    assert abs(m["attenuation_np_per_m"] - 44.8257) < 1e-3, m
    assert abs(m["skin_depth_m"] * 1000 - 22.3086) < 1e-3, m
    assert abs(m["wavelength_in_medium_m"] * 1000 - 16.7352) < 1e-3, m
    print("self-check PASS (vacuum + muscle 2.45 GHz hand-checked)")
    # Exercise D self-checks: each signature grades to itself; an
    # in-between report is UNKNOWN, never forced into a diagnosis.
    assert grade_mismatch(12.766, 44.83, 16.74) == "CORRECT"
    assert grade_mismatch(25.532, 87.89, 16.41) == "TAN_DELTA_DOUBLE_COUNT"
    assert grade_mismatch(12765.992, 4.09, 1528.43) == "GHZ_AS_MHZ"
    assert grade_mismatch(12.822, 55.46, 13.75) == "WRONG_POINT_3GHZ"
    assert grade_mismatch(12.766, 60.0, 16.74) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    # Advance 10 UNKNOWN assessment cases: rounding within 1% is CORRECT;
    # mixed and averaged triples stay UNKNOWN, never forced.
    assert grade_mismatch(12.7, 44.9, 16.8) == "CORRECT"
    assert grade_mismatch(25.532, 44.83, 16.74) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_mismatch(19.149, 66.36, 16.575) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    print("exercise D grading self-check PASS (4 signatures + UNKNOWN gate)")
    # Exercise E self-checks: fat->muscle matches the browser node
    # (Advance 11); direction flips sign, not magnitude; same medium
    # both sides is exactly Gamma = 0.
    fm = interface_reflection(2.45e9, 5.28, 0.11, 52.7, 1.74)
    assert abs(fm["eta1"] - complex(162.5384, 12.3502)) < 1e-3, fm
    assert abs(fm["eta2"] - complex(50.7996, 6.0651)) < 1e-3, fm
    assert abs(fm["gamma"] - complex(-0.522414, 0.015634)) < 1e-5, fm
    assert abs(fm["gamma_magnitude"] - 0.5226) < 1e-4, fm
    assert abs(fm["reflected_power_fraction"] * 100 - 27.32) < 0.01, fm
    assert abs(fm["vswr"] - 3.190) < 0.001, fm
    mf = interface_reflection(2.45e9, 52.7, 1.74, 5.28, 0.11)
    assert abs(mf["gamma"] + fm["gamma"]) < 1e-12, mf
    assert abs(mf["gamma_magnitude"] - fm["gamma_magnitude"]) < 1e-12, mf
    same = interface_reflection(2.45e9, 52.7, 1.74, 52.7, 1.74)
    assert same["gamma"] == 0j and same["reflected_power_fraction"] == 0, same
    bm = interface_reflection(2.45e9, 58.2, 2.54, 52.7, 1.74)
    assert abs(bm["reflected_power_fraction"] * 100 - 0.12) < 0.01, bm
    print("exercise E interface Gamma self-check PASS (fat->muscle |Gamma| 0.5226, 27.32% reflected)")
    # Exercise F self-checks: each signature grades to itself; rounding
    # within tolerance is CORRECT; a report between the magnitude-only
    # and lossless signatures, and a mixed triple (correct Gamma with
    # lossless power), stay UNKNOWN, never forced.
    assert grade_gamma(-0.522414, 0.015634, 27.32) == "CORRECT"
    assert grade_gamma(0.522414, -0.015634, 27.32) == "DIRECTION_FLIPPED"
    assert grade_gamma(-0.522239, 0.0, 27.27) == "MAGNITUDE_ONLY_ETA"
    assert grade_gamma(-0.519148, 0.0, 26.95) == "LOSSLESS_ETA"
    assert grade_gamma(-0.522414, 0.015634, 52.26) == "FIELD_AS_POWER"
    assert grade_gamma(-0.522, 0.016, 27.3) == "CORRECT"
    assert grade_gamma(-0.5207, 0.0, 27.11) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_gamma(-0.522414, 0.015634, 26.95) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    # Advance 16 assessment cases: rounding CORRECT; near-miss, mixed,
    # and averaged triples stay UNKNOWN.
    assert grade_gamma(-0.523, 0.015, 27.4) == "CORRECT"
    assert grade_gamma(-0.522414, 0.015634, 30.00) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_gamma(0.522414, -0.015634, 52.26) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_gamma(-0.520781, 0.007817, 27.135) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    print("exercise F Gamma grading self-check PASS (5 signatures + UNKNOWN gate)")
    # Exercise G self-checks: tau in Python matches the browser node
    # (Advance 17); tau_reverse = 1-Gamma_forward; same medium tau=1
    # and Poynting ratio exactly 1; |tau|>1 muscle->fat is a field
    # ratio, and the Poynting ratio stays distinct from 1-|Gamma|^2.
    assert abs(fm["tau"] - complex(0.477586, 0.015634)) < 1e-5, fm
    assert abs(fm["tau_magnitude"] - 0.4778) < 1e-4, fm
    assert abs(fm["tau_phase_deg"] - 1.87) < 0.01, fm
    assert abs(mf["tau"] - complex(1.522414, -0.015634)) < 1e-5, mf
    assert abs(mf["tau_magnitude"] - 1.5225) < 1e-4 and mf["tau_magnitude"] > 1, mf
    assert abs(mf["tau"] - (1 - fm["gamma"])) < 1e-12, mf
    assert same["tau"] == 1 and same["transmitted_poynting_ratio"] == 1, same
    assert abs(fm["transmitted_poynting_ratio"] * 100 - 72.45) < 0.01, fm
    assert abs(mf["transmitted_poynting_ratio"] * 100 - 73.06) < 0.01, mf
    sf = interface_reflection(2.45e9, 38, 1.46, 5.28, 0.11)
    assert abs(sf["tau"] - complex(1.462529, -0.024200)) < 1e-5, sf
    assert abs(sf["transmitted_poynting_ratio"] * 100 - 79.22) < 0.01, sf
    assert abs(bm["tau"] - complex(1.029891, -0.018041)) < 1e-5, bm
    assert abs(bm["transmitted_poynting_ratio"] * 100 - 100.44) < 0.01, bm
    assert abs(fm["transmitted_poynting_ratio"]
               - fm["transmitted_power_fraction_at_interface"]) > 0.001, fm
    print("exercise G tau self-check PASS (fat->muscle tau 0.477586+0.015634j, muscle->fat |tau| 1.5225)")
    # Exercise H self-checks: each signature grades to itself; rounding
    # within tolerance is CORRECT; a power midway between the Poynting
    # and crossing definitions, a mixed triple (negated tau with
    # |tau|^2-as-power), and an averaged CORRECT/MAGNITUDE_ONLY_TAU
    # triple stay UNKNOWN, never forced.
    assert grade_tau(0.477586, 0.015634, 72.45) == "CORRECT"
    assert grade_tau(-0.477586, -0.015634, 72.45) == "NEGATED_TAU"
    assert grade_tau(1.522414, -0.015634, 72.45) == "SIGN_ERROR_1_MINUS_GAMMA"
    assert grade_tau(0.477586, 0.015634, 22.83) == "TAU_SQUARED_AS_POWER"
    assert grade_tau(0.477586, 0.015634, 47.78) == "TAU_MAGNITUDE_AS_POWER"
    assert grade_tau(0.477761, 0.0, 72.42) == "MAGNITUDE_ONLY_TAU"
    assert grade_tau(0.477586, 0.015634, 72.68) == "MIXED_POWER_DEFINITIONS"
    assert grade_tau(0.478, 0.016, 72.5) == "CORRECT"
    assert grade_tau(0.477586, 0.015634, 72.565) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_tau(-0.477586, -0.015634, 22.83) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_tau(0.477674, 0.007817, 72.435) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    # Advance 22 assessment cases: mixed sign-error tau with
    # |tau|^2-as-power, and the averaged CORRECT/NEGATED_TAU triple
    # (tau = 0, contradicting its own 72.45% transmitted power), stay
    # UNKNOWN, never forced.
    assert grade_tau(1.522414, -0.015634, 22.83) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_tau(0.0, 0.0, 72.45) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    print("exercise H tau grading self-check PASS (7 signatures + UNKNOWN gate)")
    # Exercise I self-checks: return loss / VSWR / mismatch loss in
    # Python match the browser node (Advance 23); direction-symmetric
    # unlike tau; ordering flips between RL and VSWR; 10*log on
    # |Gamma| is half the return loss; same medium RL is inf.
    assert abs(fm["return_loss_db"] - 5.64) < 0.01, fm
    assert abs(fm["mismatch_loss_db"] - 1.39) < 0.01, fm
    assert abs(mf["return_loss_db"] - fm["return_loss_db"]) < 1e-12, mf
    assert abs(mf["mismatch_loss_db"] - fm["mismatch_loss_db"]) < 1e-12, mf
    assert abs(mf["vswr"] - fm["vswr"]) < 1e-12 and mf["tau"] != fm["tau"], mf
    bf = interface_reflection(2.45e9, 58.2, 2.54, 5.28, 0.11)
    assert abs(bf["vswr"] - 3.395) < 0.001 and abs(bf["return_loss_db"] - 5.27) < 0.01, bf
    assert abs(bf["mismatch_loss_db"] - 1.53) < 0.01, bf
    assert abs(sf["return_loss_db"] - 6.69) < 0.01, sf
    mb = interface_reflection(2.45e9, 52.7, 1.74, 11.4, 0.39)
    assert abs(mb["return_loss_db"] - 8.76) < 0.01, mb
    sm = interface_reflection(2.45e9, 38, 1.46, 52.7, 1.74)
    assert abs(sm["return_loss_db"] - 21.97) < 0.01, sm
    assert abs(bm["vswr"] - 1.072) < 0.001 and abs(bm["return_loss_db"] - 29.14) < 0.01, bm
    assert bf["return_loss_db"] < fm["return_loss_db"] < bm["return_loss_db"]
    assert bf["vswr"] > fm["vswr"] > bm["vswr"]
    assert abs(-10 * math.log10(fm["gamma_magnitude"])
               - fm["return_loss_db"] / 2) < 1e-12, fm
    assert abs((fm["vswr"] - 1) / (fm["vswr"] + 1)
               - fm["gamma_magnitude"]) < 1e-12, fm
    assert abs(10 ** (-fm["return_loss_db"] / 20)
               - fm["gamma_magnitude"]) < 1e-12, fm
    assert abs(10 ** (-fm["mismatch_loss_db"] / 10)
               - fm["transmitted_power_fraction_at_interface"]) < 1e-12, fm
    assert same["vswr"] == 1 and same["mismatch_loss_db"] == 0, same
    assert same["return_loss_db"] == math.inf, same
    print("exercise I return-loss self-check PASS (fat<->muscle VSWR 3.190, RL 5.64 dB, ML 1.39 dB)")
    # Exercise J self-checks: each signature grades to itself; rounding
    # within tolerance is CORRECT; mixed (inverted VSWR with half RL),
    # averaged CORRECT/TAU_AS_GAMMA, and near-miss RL triples stay
    # UNKNOWN, never forced. The VSWR window must not be widened:
    # CORRECT 3.190 and MAGNITUDE_ONLY_ETA 3.186 are 0.004 apart.
    assert grade_return_loss(3.190, 5.64, 1.39) == "CORRECT"
    assert grade_return_loss(0.314, 5.64, 1.39) == "INVERTED_VSWR"
    assert grade_return_loss(1.752, 5.64, 1.39) == "POWER_RATIO_VSWR"
    assert grade_return_loss(3.190, 2.82, 1.39) == "HALF_RETURN_LOSS_10LOG_FIELD"
    assert grade_return_loss(3.190, 11.27, 1.39) == "DOUBLE_RETURN_LOSS_20LOG_POWER"
    assert grade_return_loss(3.190, -5.64, 1.39) == "SIGN_DROPPED_RETURN_LOSS"
    assert grade_return_loss(3.190, 5.64, -1.39) == "SIGN_DROPPED_MISMATCH_LOSS"
    assert grade_return_loss(3.190, 5.64, 5.64) == "RETURN_LOSS_AS_MISMATCH_LOSS"
    assert grade_return_loss(3.190, 5.64, 2.77) == "DOUBLE_MISMATCH_LOSS"
    assert grade_return_loss(2.830, 6.41, 1.13) == "TAU_AS_GAMMA"
    assert grade_return_loss(3.159, 5.69, 1.36) == "LOSSLESS_ETA"
    assert grade_return_loss(3.186, 5.64, 1.38) == "MAGNITUDE_ONLY_ETA"
    assert grade_return_loss(3.19, 5.6, 1.4) == "CORRECT"
    assert grade_return_loss(0.314, 2.82, 1.39) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_return_loss(3.010, 6.03, 1.26) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_return_loss(3.190, 6.00, 1.39) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    # Advance 28 assessment cases: rounding CORRECT; mixed and averaged
    # triples stay UNKNOWN; magnitude-only is its own signature, and
    # widening the VSWR window would wrongly merge it into CORRECT.
    assert grade_return_loss(3.191, 5.66, 1.38) == "CORRECT"
    assert grade_return_loss(0.314, 5.64, 2.77) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_return_loss(3.190, 0, 1.39) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_return_loss(3.186, 5.64, 1.38) == "MAGNITUDE_ONLY_ETA"
    assert grade_return_loss(3.186, 5.64, 1.38, vswr_tol=0.005) == "CORRECT"
    print("exercise J return-loss grading self-check PASS (12 signatures + UNKNOWN gate)")
    # Exercise K self-checks: Gamma/eta phase in Python matches the
    # browser node (Advance 29) under e^(jwt); eta phase is half the
    # eps angle and orders by loss tangent; reversing shifts Gamma
    # phase by exactly 180 while tau phase does not; small |Gamma|
    # blood->muscle phase is -31.11 deg, not magnitude-only 0; same
    # medium Gamma phase is nan (undefined), tau phase 0 is real.
    assert abs(fm["eta1_phase_deg"] - 4.35) < 0.01, fm
    assert abs(fm["eta2_phase_deg"] - 6.81) < 0.01, fm
    assert abs(bm["eta1_phase_deg"] - 8.88) < 0.01, bm
    assert abs(sm["eta1_phase_deg"] - 7.87) < 0.01, sm
    assert abs(mb["eta2_phase_deg"] - 7.04) < 0.01, mb
    assert (bm["eta1_phase_deg"] > sm["eta1_phase_deg"]
            > mb["eta2_phase_deg"] > fm["eta2_phase_deg"]
            > fm["eta1_phase_deg"])
    eps_pp_muscle = 1.74 / (2 * math.pi * 2.45e9 * EPS0)
    assert abs(fm["eta2_phase_deg"]
               - math.degrees(0.5 * math.atan(eps_pp_muscle / 52.7))) < 1e-9
    assert abs(2 * fm["eta2_phase_deg"] - 13.62) < 0.01, fm
    assert fm["eta1_phase_deg"] > 0 and fm["eta2_phase_deg"] > 0
    assert abs(fm["gamma_phase_deg"] - 178.29) < 0.01, fm
    assert abs(mf["gamma_phase_deg"] - -1.71) < 0.01, mf
    assert abs((fm["gamma_phase_deg"] - mf["gamma_phase_deg"]) - 180) < 1e-9
    assert abs((fm["tau_phase_deg"] - mf["tau_phase_deg"]) - 180) > 90
    assert abs(bf["gamma_phase_deg"] - -2.93) < 0.01, bf
    assert abs(sf["gamma_phase_deg"] - -3.00) < 0.01, sf
    assert abs(mb["gamma_phase_deg"] - 0.28) < 0.01, mb
    assert abs(sm["gamma_phase_deg"] - -173.36) < 0.01, sm
    assert abs(bm["gamma_phase_deg"] - -31.11) < 0.01, bm
    assert bm["gamma_magnitude"] < fm["gamma_magnitude"]
    assert abs(bm["gamma_phase_deg"]) > abs(180 - fm["gamma_phase_deg"])
    assert math.isnan(same["gamma_phase_deg"]), same
    assert same["tau_phase_deg"] == 0, same
    print("exercise K phase self-check PASS (fat->muscle Gamma phase +178.29 deg, blood->muscle -31.11 deg, same-medium nan)")
    # Exercise L self-checks: each signature grades to itself; the
    # eta fields separate quadrant loss from a direction flip at the
    # same -1.71 deg Gamma phase; rounding is CORRECT; mixed
    # (quadrant-loss Gamma with doubled eta), averaged
    # CORRECT/MAGNITUDE_ONLY_OR_LOSSLESS_ETA, averaged conventions
    # (0, 0, 0), near-miss eta2, fabricated same-medium 0 deg, and
    # nan Gamma phase stay UNKNOWN, never forced.
    assert grade_phase(178.29, 4.35, 6.81) == "CORRECT"
    assert grade_phase(-1.71, 4.35, 6.81) == "QUADRANT_LOSS_ATAN"
    assert grade_phase(-1.71, 6.81, 4.35) == "DIRECTION_FLIPPED"
    assert grade_phase(180.00, 0.00, 0.00) == "MAGNITUDE_ONLY_OR_LOSSLESS_ETA"
    assert grade_phase(178.29, 8.69, 13.62) == "DROPPED_HALF_ETA_PHASE"
    assert grade_phase(3.112, 0.076, 0.119) == "RADIANS_AS_DEGREES"
    assert grade_phase(-178.29, -4.35, -6.81) == "OPPOSITE_CONVENTION_NEGATED"
    assert grade_phase(-181.71, 4.35, 6.81) == "UNWRAPPED_PHASE"
    assert grade_phase(1.87, 4.35, 6.81) == "TAU_PHASE_AS_GAMMA"
    assert grade_phase(178.3, 4.4, 6.8) == "CORRECT"
    assert grade_phase(-1.71, 8.69, 13.62) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_phase(179.14, 2.17, 3.40) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_phase(0, 0, 0) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_phase(178.29, 4.35, 7.50) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_phase(0, 6.81, 6.81) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_phase(math.nan, 6.81, 6.81) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    # Advance 34 assessment cases: rounding CORRECT; mixed and
    # convention-averaged triples stay UNKNOWN; magnitude-only is its
    # own signature, and widening to +-7 deg would wrongly merge it
    # into CORRECT.
    assert grade_phase(178.3, 4.4, 6.8) == "CORRECT"
    assert grade_phase(-1.71, 8.69, 13.62) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_phase(0, 0, 0) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_phase(180.00, 0.00, 0.00) == "MAGNITUDE_ONLY_OR_LOSSLESS_ETA"
    assert grade_phase(180.00, 0.00, 0.00, tol_deg=7.00) == "CORRECT"
    print("exercise L phase grading self-check PASS (9 signatures + UNKNOWN gate)")
    # Exercise M self-checks: beta/vp in Python match the browser node
    # (Advance 35) at cited 2.45 GHz points; beta ordering and vp
    # reversal; identities beta^2-alpha^2=k0^2 eps', 2 alpha beta=
    # k0^2 eps''; lossless k0 sqrt(eps') under-reports beta; alpha
    # filed as beta gives vp>c (error signature); muscle sweep beta
    # and vp rise, beta/f falls. Group velocity UNAVAILABLE.
    beta245 = [(58.2, 2.54, 396.60, 38.81, 0.1295, 7.724, 22.72),
               (52.7, 1.74, 375.45, 41.00, 0.1368, 7.312, 21.51),
               (38, 1.46, 319.60, 48.17, 0.1607, 6.224, 18.31),
               (11.4, 0.39, 174.71, 88.11, 0.2939, 3.402, 10.01),
               (5.28, 0.11, 118.33, 130.09, 0.4339, 2.304, 6.78)]
    rows = []
    for eps_r, sigma, beta, vp_mm, vp_c, slow, deg_mm in beta245:
        r = calculate(2.45e9, eps_r, sigma); rows.append(r)
        assert abs(r["phase_constant_rad_per_m"] - beta) < 0.01, r
        assert abs(r["phase_velocity_m_per_s"] / 1e6 - vp_mm) < 0.01, r
        assert abs(r["phase_velocity_m_per_s"] / C0 - vp_c) < 0.0001, r
        assert abs(r["slowing_factor"] - slow) < 0.001, r
        assert abs(r["phase_advance_deg_per_mm"] - deg_mm) < 0.01, r
        assert r["phase_velocity_m_per_s"] < C0, r
        k0 = 2 * math.pi * 2.45e9 / C0
        assert abs(r["phase_constant_rad_per_m"] ** 2
                   - r["attenuation_np_per_m"] ** 2 - k0 * k0 * eps_r) < 0.01, r
        assert abs(2 * r["attenuation_np_per_m"]
                   * r["phase_constant_rad_per_m"]
                   - k0 * k0 * r["eps_double_prime"]) < 0.01, r
        assert abs(r["phase_velocity_m_per_s"]
                   - 2.45e9 * r["wavelength_in_medium_m"]) < 1, r
    assert all(rows[i]["phase_constant_rad_per_m"]
               > rows[i + 1]["phase_constant_rad_per_m"] for i in range(4))
    assert all(rows[i]["phase_velocity_m_per_s"]
               < rows[i + 1]["phase_velocity_m_per_s"] for i in range(4))
    assert abs(rows[4]["phase_velocity_m_per_s"]
               / rows[0]["phase_velocity_m_per_s"] - 3.35) < 0.01
    k0 = 2 * math.pi * 2.45e9 / C0
    assert abs(k0 * math.sqrt(52.7) - 372.76) < 0.01
    assert abs((rows[1]["phase_constant_rad_per_m"] - k0 * math.sqrt(52.7))
               / rows[1]["phase_constant_rad_per_m"] * 100 - 0.72) < 0.01
    assert 2 * math.pi * 2.45e9 / rows[1]["attenuation_np_per_m"] > C0
    sweep = [(0.90, 55.03, 0.94, 141.89, 39.85), (1.80, 53.55, 1.34, 278.18, 40.66),
             (2.45, 52.7, 1.74, 375.45, 41.00), (3.00, 52.06, 2.14, 457.04, 41.24),
             (5.80, 48.485, 4.962, 856.76, 42.54)]
    prev_beta = prev_vp = 0; prev_beta_per_f = math.inf
    for ghz, eps_r, sigma, beta, vp_mm in sweep:
        r = calculate(ghz * 1e9, eps_r, sigma)
        assert abs(r["phase_constant_rad_per_m"] - beta) < 0.01, r
        assert abs(r["phase_velocity_m_per_s"] / 1e6 - vp_mm) < 0.01, r
        assert r["phase_constant_rad_per_m"] > prev_beta
        assert r["phase_velocity_m_per_s"] > prev_vp
        assert r["phase_constant_rad_per_m"] / ghz < prev_beta_per_f
        prev_beta = r["phase_constant_rad_per_m"]
        prev_vp = r["phase_velocity_m_per_s"]
        prev_beta_per_f = r["phase_constant_rad_per_m"] / ghz
    print("exercise M beta/vp self-check PASS (muscle beta 375.45 rad/m, vp 41.00 Mm/s, group velocity UNAVAILABLE)")
    # Exercise N self-checks: each signature grades to itself; the
    # vp/slowing pair separates the three correct-beta errors;
    # lossless/magnitude bracket CORRECT without merging into it;
    # rounding is CORRECT; mixed/averaged/near-miss/nan UNKNOWN.
    for name, beta, vp, slow in BETA_SIGNATURES:
        assert grade_beta(beta, vp, slow) == name, name
    assert grade_beta(375.5, 41.0, 7.31) == "CORRECT"
    assert grade_beta(44.83, 41.00, 7.312) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_beta(374.11, 41.15, 7.286) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_beta(375.45, 41.00, 7.50) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_beta(math.nan, 41.00, 7.312) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    # Advance 40 assessment cases: rounding CORRECT; mixed and
    # CORRECT/LOSSLESS-averaged triples stay UNKNOWN; lossless is its
    # own signature, and widening beta/vp/slowing tolerances to
    # 3.00/0.35/0.060 would wrongly merge both bracket near-misses
    # (lossless 372.76 low, magnitude 378.11 high) into CORRECT.
    assert grade_beta(375.5, 41.0, 7.31) == "CORRECT"
    assert grade_beta(44.83, 41.00, 7.312) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_beta(374.11, 41.15, 7.286) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_beta(372.76, 41.30, 7.259) == "LOSSLESS_BETA"
    assert grade_beta(372.76, 41.30, 7.259, beta_tol=3.00, vp_tol=0.35,
                      slowing_tol=0.060) == "CORRECT"
    assert grade_beta(378.11, 40.71, 7.364, beta_tol=3.00, vp_tol=0.35,
                      slowing_tol=0.060) == "CORRECT"
    print("exercise N beta grading self-check PASS (14 signatures, UNKNOWN gate holds)")
    # Exercise O self-checks: dB rate in Python matches the browser
    # node (Advance 41) at cited 2.45 GHz points; field/power rates
    # identical; ordering = alpha ordering; skin depth = 8.686 dB
    # distance; half-power = 3.0103 dB, shorter than skin depth,
    # 10 dB longer; half/double-rate and half-field errors pinned;
    # muscle cited sweep rises. Blood 5.8 GHz UNAVAILABLE, unused.
    assert abs(20 * math.log10(math.e) - 8.685889638) < 1e-9
    assert abs(10 * math.log10(math.e ** 2) - 8.685889638) < 1e-9
    atten245 = [(58.2, 2.54, 538.05, 5.60, 18.59),
                (52.7, 1.74, 389.35, 7.73, 25.68),
                (38, 1.46, 383.78, 7.84, 26.06),
                (11.4, 0.39, 187.54, 16.05, 53.32),
                (5.28, 0.11, 78.10, 38.55, 128.05)]
    arows = []
    for eps_r, sigma, dbm, half_mm, ten_mm in atten245:
        r = calculate(2.45e9, eps_r, sigma); arows.append(r)
        assert abs(r["attenuation_db_per_m"] - dbm) < 0.01, r
        assert abs(r["attenuation_db_per_cm"] - dbm / 100) < 0.001, r
        assert abs(r["attenuation_db_per_mm"] - dbm / 1000) < 0.0001, r
        assert abs(r["half_power_distance_m"] * 1000 - half_mm) < 0.01, r
        assert abs(r["ten_db_distance_m"] * 1000 - ten_mm) < 0.01, r
        assert abs(r["attenuation_db_per_m"] * r["skin_depth_m"]
                   - 8.685889638) < 1e-6, r
        assert abs(r["attenuation_db_per_m"]
                   * r["half_power_distance_m"]
                   - 10 * math.log10(2)) < 1e-9, r
        assert (r["half_power_distance_m"] < r["skin_depth_m"]
                < r["ten_db_distance_m"]), r
    assert all(arows[i]["attenuation_db_per_m"]
               > arows[i + 1]["attenuation_db_per_m"] for i in range(4))
    assert abs(arows[1]["attenuation_db_per_m"]
               / arows[2]["attenuation_db_per_m"] - 1.0145) < 0.001
    am = arows[1]["attenuation_np_per_m"]
    assert abs(4.342944819 * am - 194.68) < 0.01
    assert abs(17.371779276 * am - 778.70) < 0.01
    assert abs(math.log(2) / am * 1000 - 15.46) < 0.01
    assert abs(math.exp(-am * 0.01) - 0.6387) < 0.0001
    assert abs(math.exp(-2 * am * 0.01) - 0.4080) < 0.0001
    for ghz, eps_r, sigma, dbm in [(0.90, 55.03, 0.94, 204.45),
                                   (1.80, 53.55, 1.34, 297.32),
                                   (3.00, 52.06, 2.14, 481.68),
                                   (5.80, 48.485, 4.962, 1151.87)]:
        r = calculate(ghz * 1e9, eps_r, sigma)
        assert abs(r["attenuation_db_per_m"] - dbm) < 0.01, r
    print("exercise O attenuation dB self-check PASS (muscle 389.35 dB/m, half-power 7.73 mm, skin depth = 8.686 dB)")
    # Exercise P self-checks: each signature grades to itself; the
    # distance pair separates the six correct-rate slips; HALF_RATE
    # vs HALF_FIELD share 15.46 mm and only the rate separates
    # them; 3 dB near-miss stays its own signature; rounding is
    # CORRECT; mixed/averaged/near-miss/nan UNKNOWN.
    for name, dbm, half, ten in ATTENUATION_SIGNATURES:
        assert grade_attenuation(dbm, half, ten) == name, name
    assert grade_attenuation(389.4, 7.73, 25.7) == "CORRECT"
    assert grade_attenuation(194.68, 7.73, 25.68) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_attenuation(292.02, 11.60, 38.53) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_attenuation(389.35, 7.73, 30.00) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_attenuation(math.nan, 7.73, 25.68) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    # Advance 46 UNKNOWN assessment cases: rounding is CORRECT; mixed
    # and averaged triples stay UNKNOWN; the 7.71 mm 3 dB near-miss
    # grades as itself, never merged into CORRECT.
    assert grade_attenuation(389.35, 7.71, 25.68) == "THREE_DB_NEAR_MISS"
    print("exercise P attenuation grading self-check PASS (16 signatures, UNKNOWN gate holds)")
    # Exercise Q self-checks: tan delta / loss angle / Q in Python
    # match the browser node (Advance 47) at cited 2.45 GHz points;
    # tan ordering blood>skin>bone>muscle>fat is NOT the alpha
    # ordering and Q reverses it exactly; loss angle 13.62 deg is
    # not skin depth 22.31 mm; eta phase is half the loss angle;
    # muscle cited sweep non-monotonic, lowest at 2.45 GHz among
    # cited points; lossless Q is inf. Blood 5.8 GHz UNAVAILABLE.
    tan245 = [(58.2, 2.54, 0.3202, 17.75, 3.123),
              (38, 1.46, 0.2819, 15.74, 3.548),
              (11.4, 0.39, 0.2510, 14.09, 3.984),
              (52.7, 1.74, 0.2422, 13.62, 4.128),
              (5.28, 0.11, 0.1528, 8.69, 6.542)]
    trows = []
    for eps_r, sigma, tan_d, angle, q in tan245:
        r = calculate(2.45e9, eps_r, sigma); trows.append(r)
        assert abs(r["effective_loss_tangent"] - tan_d) < 0.0001, r
        assert abs(r["loss_angle_deg"] - angle) < 0.01, r
        assert abs(r["quality_factor"] - q) < 0.001, r
        assert abs(r["effective_loss_tangent"]
                   * r["quality_factor"] - 1) < 1e-12, r
        assert abs(math.tan(math.radians(r["loss_angle_deg"]))
                   - r["effective_loss_tangent"]) < 1e-12, r
    assert all(trows[i]["effective_loss_tangent"]
               > trows[i + 1]["effective_loss_tangent"] for i in range(4))
    assert all(trows[i]["quality_factor"]
               < trows[i + 1]["quality_factor"] for i in range(4))
    # Bone (index 2) beats muscle (3) on tan delta, loses on alpha.
    assert trows[2]["attenuation_np_per_m"] < trows[3]["attenuation_np_per_m"]
    assert abs(trows[0]["effective_loss_tangent"]
               / trows[4]["effective_loss_tangent"] - 2.0948) < 0.001
    assert abs(trows[3]["loss_angle_deg"] / 2 - 6.81) < 0.01
    assert abs(trows[3]["skin_depth_m"] * 1000 - 22.31) < 0.01
    assert abs(1.74 / 52.7 - 0.0330) < 0.0001
    assert abs(trows[3]["effective_loss_tangent"] * 100 - 24.22) < 0.01
    assert abs(2 * trows[3]["effective_loss_tangent"] - 0.4845) < 0.0001
    sweep_tan = [(0.90, 55.03, 0.94, 0.3412), (1.80, 53.55, 1.34, 0.2499),
                 (2.45, 52.7, 1.74, 0.2422), (3.00, 52.06, 2.14, 0.2463),
                 (5.80, 48.485, 4.962, 0.3172)]
    stans = []
    for ghz, eps_r, sigma, tan_d in sweep_tan:
        r = calculate(ghz * 1e9, eps_r, sigma); stans.append(r["effective_loss_tangent"])
        assert abs(r["effective_loss_tangent"] - tan_d) < 0.0001, r
    assert stans[2] == min(stans) and stans[0] > stans[1] > stans[2] < stans[3] < stans[4]
    lossless = calculate(2.45e9, 52.7, 0)
    assert lossless["effective_loss_tangent"] == 0
    assert lossless["loss_angle_deg"] == 0
    assert lossless["quality_factor"] == math.inf
    print("exercise Q loss tangent self-check PASS (muscle tan delta 0.2422, loss angle 13.62 deg, Q 4.128, lossless Q inf)")
    # Exercise R self-checks: each signature grades to itself; the
    # full triple separates the near-miss pairs (double-count vs
    # sqrt, half-angle pair, wrong-point rows); rounding is
    # CORRECT; mixed/averaged/near-miss/nan UNKNOWN.
    for name, tan_d, angle, q in LOSS_TANGENT_SIGNATURES:
        assert grade_loss_tangent(tan_d, angle, q) == name, name
    assert grade_loss_tangent(0.242, 13.6, 4.13) == "CORRECT"
    assert grade_loss_tangent(0.0330, 13.62, 4.128) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_loss_tangent(0.3634, 19.97, 2.752) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_loss_tangent(0.2422, 13.62, 4.50) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_loss_tangent(math.nan, 13.62, 4.128) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_loss_tangent(0.4845, 25.85, 2.064) == "DOUBLE_COUNT"
    assert grade_loss_tangent(0.4922, 26.21, 2.032) == "SQRT_TAN"
    assert grade_loss_tangent(0.1194, 6.81, 8.376) == "TAN_HALF_ANGLE"
    assert grade_loss_tangent(0.1211, 6.91, 8.256) == "TAN_HALVED"
    # Advance 52 assessment cases: rounding CORRECT; mixed and
    # averaged triples stay UNKNOWN; the half-angle near-miss keeps
    # its exact TAN_HALVED label, never merged into TAN_HALF_ANGLE.
    assert grade_loss_tangent(0.242, 13.6, 4.13) == "CORRECT"
    assert grade_loss_tangent(0.0330, 13.62, 4.128) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_loss_tangent(0.3634, 19.97, 2.752) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_loss_tangent(0.1211, 6.91, 8.256) == "TAN_HALVED"
    assert grade_loss_tangent(0.1194, 6.81, 8.376) == "TAN_HALF_ANGLE"
    print("exercise R loss tangent grading self-check PASS (17 signatures, UNKNOWN gate holds)")
    # Exercise S self-checks: N = n' - j*kappa in Python matches the
    # browser node (Advance 53) at cited 2.45 GHz points; n' ordering
    # = beta ordering, kappa ordering = alpha ordering (muscle edges
    # skin, unlike tan delta); identities n'^2-kappa^2=eps',
    # 2 n' kappa=eps''; kappa/n' = tan(loss angle/2) = 0.1194, not
    # tan delta/2 = 0.1211; |N| above n' above sqrt(eps'); muscle
    # cited sweep n' falls, kappa lowest at 2.45 GHz among cited
    # points; lossless kappa 0, n' = |N| = sqrt(eps'). Blood 5.8 GHz
    # UNAVAILABLE, unused.
    n245 = [(58.2, 2.54, 7.7237, 1.2064, 7.8173),
            (52.7, 1.74, 7.3118, 0.8730, 7.3637),
            (38, 1.46, 6.2242, 0.8605, 6.2834),
            (11.4, 0.39, 3.4025, 0.4205, 3.4284),
            (5.28, 0.11, 2.3045, 0.1751, 2.3111)]
    nrows = []
    for eps_r, sigma, n_p, kap, n_mag in n245:
        r = calculate(2.45e9, eps_r, sigma); nrows.append(r)
        assert abs(r["refractive_index_real"] - n_p) < 0.0001, r
        assert abs(r["extinction_coefficient"] - kap) < 0.0001, r
        assert abs(r["refractive_index_magnitude"] - n_mag) < 0.0001, r
        assert abs(r["refractive_index_real"] ** 2
                   - r["extinction_coefficient"] ** 2 - eps_r) < 1e-9, r
        assert abs(2 * r["refractive_index_real"]
                   * r["extinction_coefficient"]
                   - r["eps_double_prime"]) < 1e-9, r
        assert r["refractive_index_magnitude"] > r["refractive_index_real"] \
            > math.sqrt(eps_r), r
        k0 = 2 * math.pi * 2.45e9 / C0
        assert abs(r["refractive_index_real"]
                   - r["phase_constant_rad_per_m"] / k0) < 1e-6, r
        assert abs(r["extinction_coefficient"]
                   - r["attenuation_np_per_m"] / k0) < 1e-6, r
        assert abs(r["refractive_index_real"] - r["slowing_factor"]) < 1e-6, r
    assert all(nrows[i]["refractive_index_real"]
               > nrows[i + 1]["refractive_index_real"] for i in range(4))
    assert all(nrows[i]["extinction_coefficient"]
               > nrows[i + 1]["extinction_coefficient"] for i in range(4))
    assert abs(nrows[1]["extinction_coefficient"]
               / nrows[2]["extinction_coefficient"] - 1.0145) < 0.001
    assert abs(nrows[1]["extinction_coefficient"]
               / nrows[1]["refractive_index_real"] - 0.1194) < 0.0001
    assert abs(nrows[1]["effective_loss_tangent"] / 2 - 0.1211) < 0.0001
    assert abs(math.sqrt(52.7) - 7.2595) < 0.0001
    assert abs(math.hypot(52.7, nrows[1]["eps_double_prime"]) - 54.2242) < 0.0001
    assert abs(nrows[1]["eps_double_prime"] / 2 - 6.3830) < 0.0001
    sweep_n = [(0.90, 55.03, 0.94, 7.5224, 1.2479),
               (1.80, 53.55, 1.34, 7.3738, 0.9074),
               (2.45, 52.7, 1.74, 7.3118, 0.8730),
               (3.00, 52.06, 2.14, 7.2690, 0.8820),
               (5.80, 48.485, 4.962, 7.0481, 1.0909)]
    prev_n = math.inf; kappas = []
    for ghz, eps_r, sigma, n_p, kap in sweep_n:
        r = calculate(ghz * 1e9, eps_r, sigma)
        assert abs(r["refractive_index_real"] - n_p) < 0.0001, r
        assert abs(r["extinction_coefficient"] - kap) < 0.0001, r
        assert r["refractive_index_real"] < prev_n, r
        prev_n = r["refractive_index_real"]; kappas.append(kap)
    assert kappas[2] == min(kappas)
    lossless_n = calculate(2.45e9, 52.7, 0)
    assert lossless_n["extinction_coefficient"] == 0
    assert abs(lossless_n["refractive_index_real"] - math.sqrt(52.7)) < 1e-12
    assert abs(lossless_n["refractive_index_magnitude"]
               - lossless_n["refractive_index_real"]) < 1e-12
    print("exercise S complex refractive index self-check PASS (muscle N 7.3118 - j0.8730, |N| 7.3637, lossless kappa 0)")
    # Exercise T self-checks: each signature grades to itself; the
    # full triple separates the near-miss pairs (lossless vs
    # sigma-as-eps'' on kappa, swapped/sign-flipped sharing |N|,
    # wrong-point rows); rounding is CORRECT; mixed/averaged/
    # near-miss/nan UNKNOWN.
    for name, n_p, kap, mag in REFRACTIVE_INDEX_SIGNATURES:
        assert grade_refractive_index(n_p, kap, mag) == name, name
    assert grade_refractive_index(7.312, 0.873, 7.364) == "CORRECT"
    assert grade_refractive_index(7.3637, 0.8730, 7.3637) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_refractive_index(7.3851, 1.2923, 7.5081) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_refractive_index(7.3118, 0.95, 7.3733) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_refractive_index(math.nan, 0.8730, 7.3637) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_refractive_index(7.2595, 0.0, 7.2595) == "LOSSLESS_SQRT_EPS"
    assert grade_refractive_index(7.2605, 0.1198, 7.2615) == "SIGMA_AS_EPS_PP"
    assert grade_refractive_index(0.8730, 7.3118, 7.3637) == "PARTS_SWAPPED"
    assert grade_refractive_index(7.3118, -0.8730, 7.3637) == "SIGN_FLIPPED"
    # Advance 58 assessment: sigma-as-eps'' separates from lossless
    # on kappa alone (n' gap 0.0010, |N| gap 0.0020, both in-window);
    # averaged triple also breaks n'^2 - kappa^2 = eps'.
    assert abs(7.2605 - 7.2595) <= 0.002 and abs(7.2615 - 7.2595) <= 0.002
    assert abs(0.1198 - 0.0) > 0.002
    assert abs((7.3851 ** 2 - 1.2923 ** 2) - 52.7) > 0.1
    print("exercise T refractive index grading self-check PASS (19 signatures, UNKNOWN gate holds)")
    # Exercise U self-checks: gamma = alpha + j*beta in Python
    # matches browser node (Advance 59) at cited 2.45 GHz points;
    # |gamma| ordering = beta ordering, phase = 90 - eta phase (fat
    # highest, blood lowest), gamma = j*k0*N, gamma^2 identity,
    # scalar sum / swapped parts / lossless near-miss distinct;
    # muscle cited sweep |gamma| rises, phase highest 2.45 GHz
    # cited; lossless alpha 0, phase exactly 90. Blood 5.8 GHz
    # UNAVAILABLE, unused.
    g245 = [(58.2, 2.54, 61.95, 396.60, 401.41, 81.12),
            (52.7, 1.74, 44.83, 375.45, 378.11, 83.19),
            (38, 1.46, 44.18, 319.60, 322.64, 82.13),
            (11.4, 0.39, 21.59, 174.71, 176.04, 82.96),
            (5.28, 0.11, 8.99, 118.33, 118.67, 85.65)]
    grows = []
    for eps_r, sigma, a, b, mag, phase in g245:
        r = calculate(2.45e9, eps_r, sigma); grows.append(r)
        assert abs(r["propagation_constant_real"] - a) < 0.01, r
        assert abs(r["propagation_constant_imag"] - b) < 0.01, r
        assert abs(r["propagation_constant_magnitude_per_m"] - mag) < 0.01, r
        assert abs(r["propagation_constant_phase_deg"] - phase) < 0.01, r
        assert r["propagation_constant_real"] == r["attenuation_np_per_m"]
        assert r["propagation_constant_imag"] == r["phase_constant_rad_per_m"]
        k0 = 2 * math.pi * 2.45e9 / C0
        gamma = complex(r["propagation_constant_real"],
                        r["propagation_constant_imag"])
        n_c = complex(r["refractive_index_real"],
                      -r["extinction_coefficient"])
        assert abs(gamma - 1j * k0 * n_c) < 1e-6, r
        assert abs(r["propagation_constant_phase_deg"]
                   - (90 - math.degrees(math.atan(
                       r["extinction_coefficient"]
                       / r["refractive_index_real"])))) < 1e-9, r
    assert all(grows[i]["propagation_constant_magnitude_per_m"]
               > grows[i + 1]["propagation_constant_magnitude_per_m"]
               for i in range(4))
    assert grows[4]["propagation_constant_phase_deg"] == max(
        r["propagation_constant_phase_deg"] for r in grows)
    assert grows[0]["propagation_constant_phase_deg"] == min(
        r["propagation_constant_phase_deg"] for r in grows)
    gm = grows[1]
    gamma_m = complex(gm["propagation_constant_real"],
                      gm["propagation_constant_imag"])
    assert abs(gamma_m ** 2 - complex(-138950.82, 33659.30)) < 0.01
    assert abs(gm["propagation_constant_real"]
               + gm["propagation_constant_imag"] - 420.27) < 0.01
    assert abs(math.degrees(math.atan2(
        gm["propagation_constant_real"],
        gm["propagation_constant_imag"])) - 6.81) < 0.01
    sweep_g = [(0.90, 55.03, 0.94, 143.83, 80.58),
               (1.80, 53.55, 1.34, 280.28, 82.98),
               (2.45, 52.7, 1.74, 378.11, 83.19),
               (3.00, 52.06, 2.14, 460.39, 83.08),
               (5.80, 48.485, 4.962, 866.96, 81.20)]
    prev_mag = 0; phases = []
    for ghz, eps_r, sigma, mag, phase in sweep_g:
        r = calculate(ghz * 1e9, eps_r, sigma)
        assert abs(r["propagation_constant_magnitude_per_m"] - mag) < 0.01, r
        assert abs(r["propagation_constant_phase_deg"] - phase) < 0.01, r
        assert r["propagation_constant_magnitude_per_m"] > prev_mag, r
        prev_mag = r["propagation_constant_magnitude_per_m"]
        phases.append(phase)
    assert phases[2] == max(phases)
    lossless_g = calculate(2.45e9, 52.7, 0)
    assert lossless_g["propagation_constant_real"] == 0
    assert abs(lossless_g["propagation_constant_imag"] - 372.76) < 0.01
    assert lossless_g["propagation_constant_phase_deg"] == 90
    print("exercise U propagation constant self-check PASS (muscle gamma 44.83 + j375.45, |gamma| 378.11, phase +83.19 deg, lossless +90)")
    # Exercise V self-checks: each signature grades to itself; the
    # full quadruple separates lossless vs sigma-as-eps'' and
    # swapped parts sharing |gamma|; rounding CORRECT; mixed/
    # averaged/near-miss/nan UNKNOWN.
    for name, a, b, mag, phase in PROPAGATION_CONSTANT_SIGNATURES:
        assert grade_propagation_constant(a, b, mag, phase) == name, name
    assert grade_propagation_constant(44.8, 375.46, 378.1, 83.2) == "CORRECT"
    assert grade_propagation_constant(375.45, 44.83, 420.27, 6.81) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_propagation_constant(22.41, 374.10, 374.77, 86.60) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_propagation_constant(44.83, 375.45, 378.11, 80.0) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_propagation_constant(math.nan, 375.45, 378.11, 83.19) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_propagation_constant(0.0, 372.76, 372.76, 90.0) == "LOSSLESS"
    assert grade_propagation_constant(6.15, 372.81, 372.86, 89.05) == "SIGMA_AS_EPS_PP"
    # Advance 64 assessment cases: the widened tolerances a learner
    # proposes would merge SIGMA_AS_EPS_PP into LOSSLESS, which is
    # exactly why the proposal fails; at the stated tolerances the
    # exact label holds (asserted above).
    assert grade_propagation_constant(
        6.15, 372.81, 372.86, 89.05,
        part_tol=6.20, mag_tol=0.11, phase_tol=1.00) == "LOSSLESS"
    print("exercise V propagation grading self-check PASS (17 signatures, UNKNOWN gate holds)")
    # Exercise W self-checks: eps = eps' - j*eps'' in Python matches
    # browser node (Advance 65) at cited 2.45 GHz points; |eps|
    # ordering = eps' ordering, |phase| ordering = tan delta
    # (bone/muscle swap), N^2 = eps, phase = -(loss angle),
    # gamma phase = 90 + phase/2, scalar sum / sigma-as-eps'' /
    # double-count distinct; muscle cited sweep |eps| falls every
    # step, |phase| smallest 2.45 GHz cited; lossless phase 0.
    # Blood 5.8 GHz UNAVAILABLE, unused.
    e245 = [(58.2, 2.54, 18.635, 61.11, -17.75),
            (52.7, 1.74, 12.766, 54.22, -13.62),
            (38, 1.46, 10.712, 39.48, -15.74),
            (11.4, 0.39, 2.861, 11.75, -14.09),
            (5.28, 0.11, 0.807, 5.34, -8.69)]
    erows = []
    for eps_r, sigma, pp, mag, phase in e245:
        r = calculate(2.45e9, eps_r, sigma); erows.append(r)
        assert r["complex_permittivity_real"] == eps_r
        assert abs(r["complex_permittivity_imag"] + pp) < 0.001, r
        assert abs(r["complex_permittivity_magnitude"] - mag) < 0.01, r
        assert abs(r["complex_permittivity_phase_deg"] - phase) < 0.01, r
        assert abs(r["complex_permittivity_phase_deg"]
                   + r["loss_angle_deg"]) < 1e-9, r
        assert abs(r["propagation_constant_phase_deg"]
                   - (90 + r["complex_permittivity_phase_deg"] / 2)) < 1e-9, r
        eps_c = complex(r["complex_permittivity_real"],
                        r["complex_permittivity_imag"])
        n_c = complex(r["refractive_index_real"],
                      -r["extinction_coefficient"])
        assert abs(n_c ** 2 - eps_c) < 1e-9, r
    assert all(erows[i]["complex_permittivity_magnitude"]
               > erows[i + 1]["complex_permittivity_magnitude"]
               for i in range(4))
    # |phase| order blood > skin > bone > muscle > fat: bone/muscle
    # swap vs the |eps| order above.
    assert (abs(erows[0]["complex_permittivity_phase_deg"])
            > abs(erows[2]["complex_permittivity_phase_deg"])
            > abs(erows[3]["complex_permittivity_phase_deg"])
            > abs(erows[1]["complex_permittivity_phase_deg"])
            > abs(erows[4]["complex_permittivity_phase_deg"]))
    em = erows[1]
    assert abs(em["complex_permittivity_real"]
               - em["complex_permittivity_imag"] - 65.47) < 0.01
    assert abs(math.hypot(52.7, 1.74) - 52.73) < 0.01
    assert abs(-math.degrees(math.atan2(1.74, 52.7)) + 1.89) < 0.01
    assert abs(math.hypot(52.7, 25.532) - 58.56) < 0.01
    sweep_e = [(0.90, 55.03, 0.94, 58.14, -18.84),
               (1.80, 53.55, 1.34, 55.20, -14.03),
               (2.45, 52.7, 1.74, 54.22, -13.62),
               (3.00, 52.06, 2.14, 53.62, -13.84),
               (5.80, 48.485, 4.962, 50.87, -17.60)]
    prev_mag = math.inf; phases = []
    for ghz, eps_r, sigma, mag, phase in sweep_e:
        r = calculate(ghz * 1e9, eps_r, sigma)
        assert abs(r["complex_permittivity_magnitude"] - mag) < 0.01, r
        assert abs(r["complex_permittivity_phase_deg"] - phase) < 0.01, r
        assert r["complex_permittivity_magnitude"] < prev_mag, r
        prev_mag = r["complex_permittivity_magnitude"]
        phases.append(abs(phase))
    assert phases[2] == min(phases)
    lossless_e = calculate(2.45e9, 52.7, 0)
    assert lossless_e["complex_permittivity_imag"] == 0
    assert lossless_e["complex_permittivity_magnitude"] == 52.7
    assert lossless_e["complex_permittivity_phase_deg"] == 0
    print("exercise W complex permittivity self-check PASS (muscle 52.70 - j12.766, |eps| 54.22, phase -13.62 deg, lossless 0)")
    # Exercise X self-checks: each signature grades to itself; the
    # full quadruple separates lossless / tan-delta-as-eps'' /
    # sigma-as-eps'' and swapped parts sharing |eps|; rounding
    # CORRECT; mixed/averaged/near-miss/nan UNKNOWN.
    for name, re, im, mag, phase in COMPLEX_PERMITTIVITY_SIGNATURES:
        assert grade_complex_permittivity(re, im, mag, phase) == name, name
    assert grade_complex_permittivity(52.7, -12.77, 54.2, -13.6) == "CORRECT"
    assert grade_complex_permittivity(12.766, -52.70, 65.47, -76.38) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_complex_permittivity(52.70, -6.383, 53.46, -6.81) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_complex_permittivity(52.70, -12.766, 54.22, -10.0) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_complex_permittivity(math.nan, -12.766, 54.22, -13.62) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_complex_permittivity(52.70, 0.0, 52.70, 0.0) == "LOSSLESS"
    assert grade_complex_permittivity(52.70, -0.2422, 52.70, -0.26) == "TAN_DELTA_AS_EPS_PP"
    assert grade_complex_permittivity(52.70, -1.74, 52.73, -1.89) == "SIGMA_AS_EPS_PP"
    print("exercise X complex-permittivity grading self-check PASS (16 signatures, UNKNOWN gate holds)")
    # Advance 70 UNKNOWN assessment cases: rounding is CORRECT; mixed
    # and averaged quadruples stay UNKNOWN; TAN_DELTA_AS_EPS_PP keeps
    # its exact label, and widening parts/phase tolerances merges it
    # into LOSSLESS (asserted, so the merge is proven, not assumed).
    assert grade_complex_permittivity(52.7, -12.77, 54.2, -13.6) == "CORRECT"
    assert grade_complex_permittivity(12.766, -52.70, 65.47, -76.38) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_complex_permittivity(52.70, -6.383, 53.46, -6.81) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_complex_permittivity(52.70, -0.2422, 52.70, -0.26) == "TAN_DELTA_AS_EPS_PP"
    assert grade_complex_permittivity(52.70, -0.2422, 52.70, -0.26,
                                     part_tol=0.25, phase_tol=0.27) == "LOSSLESS"
    # Exercise Y self-checks: eta = Re+j*Im in Python matches browser
    # node (Advance 71) at cited 2.45 GHz points; |eta| ordering
    # reverses |eps| (fat highest, blood lowest), phase ordering =
    # tan delta (bone/muscle swap), eta*N = eta0, phase =
    # -phase(eps)/2 = 90-phase(gamma), eta matches
    # interface_reflection eta2 for muscle; scalar sum / lossless /
    # sigma-as-eps'' / double-count distinct; muscle cited sweep
    # |eta| rises every step, phase smallest 2.45 GHz cited;
    # lossless imag/phase exactly 0. Blood 5.8 GHz UNAVAILABLE.
    y245 = [(5.28, 0.11, 162.54, 12.35, 163.01, 4.35),
            (11.4, 0.39, 109.06, 13.48, 109.89, 7.04),
            (38, 1.46, 59.39, 8.21, 59.96, 7.87),
            (52.7, 1.74, 50.80, 6.07, 51.16, 6.81),
            (58.2, 2.54, 47.61, 7.44, 48.19, 8.88)]
    yrows = []
    eta0 = math.sqrt(MU0 / EPS0)
    for eps_r, sigma, re, im, mag, phase in y245:
        r = calculate(2.45e9, eps_r, sigma); yrows.append(r)
        assert abs(r["intrinsic_impedance_real_ohm"] - re) < 0.01, r
        assert abs(r["intrinsic_impedance_imag_ohm"] - im) < 0.01, r
        assert abs(r["intrinsic_impedance_magnitude_ohm"] - mag) < 0.01, r
        assert abs(r["intrinsic_impedance_phase_deg"] - phase) < 0.01, r
        assert abs(r["intrinsic_impedance_phase_deg"]
                   + r["complex_permittivity_phase_deg"] / 2) < 1e-9, r
        assert abs(r["intrinsic_impedance_phase_deg"]
                   - (90 - r["propagation_constant_phase_deg"])) < 1e-9, r
        eta_c = complex(r["intrinsic_impedance_real_ohm"],
                        r["intrinsic_impedance_imag_ohm"])
        n_c = complex(r["refractive_index_real"],
                      -r["extinction_coefficient"])
        assert abs(eta_c * n_c - eta0) < 1e-9, r
        assert abs(abs(eta_c)
                   - r["intrinsic_impedance_magnitude_ohm"]) < 1e-9, r
    assert all(yrows[i]["intrinsic_impedance_magnitude_ohm"]
               > yrows[i + 1]["intrinsic_impedance_magnitude_ohm"]
               for i in range(4))
    assert abs(yrows[0]["intrinsic_impedance_magnitude_ohm"]
               / yrows[4]["intrinsic_impedance_magnitude_ohm"]
               - 3.3825) < 0.001
    # Phase order blood > skin > bone > muscle > fat (indices
    # 4,2,1,3,0): bone/muscle swap vs |eta| order above.
    assert (yrows[4]["intrinsic_impedance_phase_deg"]
            > yrows[2]["intrinsic_impedance_phase_deg"]
            > yrows[1]["intrinsic_impedance_phase_deg"]
            > yrows[3]["intrinsic_impedance_phase_deg"]
            > yrows[0]["intrinsic_impedance_phase_deg"])
    ym = yrows[3]
    assert abs(ym["intrinsic_impedance_real_ohm"]
               + ym["intrinsic_impedance_imag_ohm"] - 56.86) < 0.01
    assert abs(eta0 / math.sqrt(52.7) - 51.90) < 0.01
    # eta matches interface_reflection's eta2 (muscle as medium 2).
    assert abs(complex(ym["intrinsic_impedance_real_ohm"],
                       ym["intrinsic_impedance_imag_ohm"])
               - fm["eta2"]) < 1e-9, ym
    sweep_y = [(0.90, 55.03, 0.94, 49.41, 9.42),
               (1.80, 53.55, 1.34, 50.71, 7.02),
               (2.45, 52.7, 1.74, 51.16, 6.81),
               (3.00, 52.06, 2.14, 51.45, 6.92),
               (5.80, 48.485, 4.962, 52.82, 8.80)]
    prev_mag = 0.0; phases = []
    for ghz, eps_r, sigma, mag, phase in sweep_y:
        r = calculate(ghz * 1e9, eps_r, sigma)
        assert abs(r["intrinsic_impedance_magnitude_ohm"] - mag) < 0.01, r
        assert abs(r["intrinsic_impedance_phase_deg"] - phase) < 0.01, r
        assert r["intrinsic_impedance_magnitude_ohm"] > prev_mag, r
        prev_mag = r["intrinsic_impedance_magnitude_ohm"]
        phases.append(r["intrinsic_impedance_phase_deg"])
    assert phases[2] == min(phases)
    lossless_y = calculate(2.45e9, 52.7, 0)
    assert lossless_y["intrinsic_impedance_imag_ohm"] == 0
    assert lossless_y["intrinsic_impedance_phase_deg"] == 0
    assert abs(lossless_y["intrinsic_impedance_real_ohm"] - 51.90) < 0.01
    print("exercise Y intrinsic impedance self-check PASS (muscle 50.80+j6.07 ohm, |eta| 51.16, phase +6.81 deg, lossless 51.90+j0)")
    # Exercise Z self-checks: each signature grades to itself;
    # rounding is CORRECT; mixed/averaged/near-miss/nan UNKNOWN.
    for name, re, im, mag, phase in INTRINSIC_IMPEDANCE_SIGNATURES:
        assert grade_intrinsic_impedance(re, im, mag, phase) == name, name
    assert grade_intrinsic_impedance(50.8, 6.1, 51.2, 6.8) == "CORRECT"
    assert grade_intrinsic_impedance(40.21, 31.63, 56.86, 38.19) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_intrinsic_impedance(51.35, 3.04, 51.53, 3.40) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_intrinsic_impedance(50.80, 6.07, 51.16, 3.0) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_intrinsic_impedance(math.nan, 6.07, 51.16, 6.81) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_intrinsic_impedance(51.90, 0.0, 51.90, 0.0) == "LOSSLESS"
    assert grade_intrinsic_impedance(51.89, 0.12, 51.89, 0.13) == "TAN_DELTA_AS_EPS_PP"
    assert grade_intrinsic_impedance(51.16, 0.0, 51.16, 0.0) == "MAGNITUDE_ONLY"
    assert grade_intrinsic_impedance(0.0, 0.0, 0.0, -6.81) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    print("exercise Z intrinsic-impedance grading self-check PASS (19 signatures + UNKNOWN gate)")
    # Advance 76 UNKNOWN assessment cases: rounding is CORRECT; mixed
    # and averaged quadruples stay UNKNOWN; LOSSLESS keeps its exact
    # label, and widening parts/|eta| tolerances merges it into
    # MAGNITUDE_ONLY (asserted, so the merge is proven, not assumed).
    assert grade_intrinsic_impedance(50.8, 6.1, 51.2, 6.8) == "CORRECT"
    assert grade_intrinsic_impedance(40.21, 31.63, 56.86, 38.19) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_intrinsic_impedance(51.35, 3.04, 51.53, 3.40) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_intrinsic_impedance(51.90, 0.0, 51.90, 0.0) == "LOSSLESS"
    assert grade_intrinsic_impedance(51.90, 0.0, 51.90, 0.0,
                                     part_tol=0.75, mag_tol=0.75) == "MAGNITUDE_ONLY"
    # Exercise AA self-checks: Y = G+jB in Python matches browser
    # node (Advance 77) at cited 2.45 GHz points (mS); |Y| ordering
    # reverses |eta| (blood highest, fat lowest), |phase(Y)| order =
    # tan delta (bone/muscle swap), Y*eta = 1, Y = N/eta0,
    # phase(Y) = -phase(eta) = phase(eps)/2; scalar sum/difference,
    # 1/Re(eta), lossless / sigma-as-eps'' / double-count distinct;
    # muscle cited sweep |Y| falls every step, |phase| smallest
    # 2.45 GHz cited; lossless imag/phase exactly 0. Blood 5.8 GHz
    # UNAVAILABLE.
    aa245 = [(58.2, 2.54, 20.50, -3.20, 20.75, -8.88),
             (52.7, 1.74, 19.41, -2.32, 19.55, -6.81),
             (38, 1.46, 16.52, -2.28, 16.68, -7.87),
             (11.4, 0.39, 9.03, -1.12, 9.10, -7.04),
             (5.28, 0.11, 6.12, -0.46, 6.13, -4.35)]
    aarows = []
    for eps_r, sigma, g, b, mag, phase in aa245:
        r = calculate(2.45e9, eps_r, sigma); aarows.append(r)
        assert abs(r["intrinsic_admittance_real_s"] * 1000 - g) < 0.01, r
        assert abs(r["intrinsic_admittance_imag_s"] * 1000 - b) < 0.01, r
        assert abs(r["intrinsic_admittance_magnitude_s"] * 1000 - mag) < 0.01, r
        assert abs(r["intrinsic_admittance_phase_deg"] - phase) < 0.01, r
        assert abs(r["intrinsic_admittance_phase_deg"]
                   + r["intrinsic_impedance_phase_deg"]) < 1e-9, r
        assert abs(r["intrinsic_admittance_phase_deg"]
                   - r["complex_permittivity_phase_deg"] / 2) < 1e-9, r
        y_c = complex(r["intrinsic_admittance_real_s"],
                      r["intrinsic_admittance_imag_s"])
        eta_c = complex(r["intrinsic_impedance_real_ohm"],
                        r["intrinsic_impedance_imag_ohm"])
        n_c = complex(r["refractive_index_real"],
                      -r["extinction_coefficient"])
        assert abs(y_c * eta_c - 1) < 1e-9, r
        assert abs(y_c - n_c / eta0) < 1e-12, r
        assert r["intrinsic_admittance_real_s"] >= 0, r
        assert r["intrinsic_admittance_imag_s"] <= 0, r
    assert all(aarows[i]["intrinsic_admittance_magnitude_s"]
               > aarows[i + 1]["intrinsic_admittance_magnitude_s"]
               for i in range(4))
    assert abs(aarows[0]["intrinsic_admittance_magnitude_s"]
               / aarows[4]["intrinsic_admittance_magnitude_s"]
               - 3.3825) < 0.001
    # |phase| order blood > skin > bone > muscle > fat (indices
    # 0,2,3,1,4): bone/muscle swap vs |Y| order above.
    assert (abs(aarows[0]["intrinsic_admittance_phase_deg"])
            > abs(aarows[2]["intrinsic_admittance_phase_deg"])
            > abs(aarows[3]["intrinsic_admittance_phase_deg"])
            > abs(aarows[1]["intrinsic_admittance_phase_deg"])
            > abs(aarows[4]["intrinsic_admittance_phase_deg"]))
    aam = aarows[1]
    assert abs((aam["intrinsic_admittance_real_s"]
                + aam["intrinsic_admittance_imag_s"]) * 1000 - 17.09) < 0.01
    assert abs((aam["intrinsic_admittance_real_s"]
                - aam["intrinsic_admittance_imag_s"]) * 1000 - 21.73) < 0.01
    assert abs(1000 / aam["intrinsic_impedance_real_ohm"] - 19.69) < 0.01
    assert abs(abs(aam["intrinsic_admittance_imag_s"])
               / aam["intrinsic_admittance_real_s"] - 0.1194) < 0.0001
    sweep_aa = [(0.90, 55.03, 0.94, 20.24, -9.42),
                (1.80, 53.55, 1.34, 19.72, -7.02),
                (2.45, 52.7, 1.74, 19.55, -6.81),
                (3.00, 52.06, 2.14, 19.44, -6.92),
                (5.80, 48.485, 4.962, 18.93, -8.80)]
    prev_mag = math.inf; phases = []
    for ghz, eps_r, sigma, mag, phase in sweep_aa:
        r = calculate(ghz * 1e9, eps_r, sigma)
        assert abs(r["intrinsic_admittance_magnitude_s"] * 1000 - mag) < 0.01, r
        assert abs(r["intrinsic_admittance_phase_deg"] - phase) < 0.01, r
        assert r["intrinsic_admittance_magnitude_s"] < prev_mag, r
        prev_mag = r["intrinsic_admittance_magnitude_s"]
        phases.append(abs(r["intrinsic_admittance_phase_deg"]))
    assert phases[2] == min(phases)
    lossless_aa = calculate(2.45e9, 52.7, 0)
    assert lossless_aa["intrinsic_admittance_imag_s"] == 0
    assert lossless_aa["intrinsic_admittance_phase_deg"] == 0
    assert abs(lossless_aa["intrinsic_admittance_real_s"] * 1000 - 19.27) < 0.01
    print("exercise AA intrinsic admittance self-check PASS (muscle 19.41-j2.32 mS, |Y| 19.55, phase -6.81 deg, lossless 19.27+j0)")
    # Exercise AB self-checks: each signature grades to itself;
    # rounding is CORRECT; mixed/averaged/near-miss/nan UNKNOWN;
    # zero B cannot grade as tan-delta-as-eps'' (small-field tol).
    for name, re, im, mag, phase in INTRINSIC_ADMITTANCE_SIGNATURES:
        assert grade_intrinsic_admittance(re, im, mag, phase) == name, name
    assert grade_intrinsic_admittance(19.4, -2.3, 19.5, -6.8) == "CORRECT"
    assert grade_intrinsic_admittance(15.36, -12.09, 17.09, -38.19) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_intrinsic_admittance(19.34, -1.16, 19.41, -3.40) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_intrinsic_admittance(19.41, -2.32, 19.55, -3.0) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_intrinsic_admittance(math.nan, -2.32, 19.55, -6.81) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_intrinsic_admittance(19.27, 0.0, 19.27, 0.0) == "LOSSLESS"
    assert grade_intrinsic_admittance(19.27, -0.04, 19.27, -0.13) == "TAN_DELTA_AS_EPS_PP"
    assert grade_intrinsic_admittance(19.55, 0.0, 19.55, 0.0) == "MAGNITUDE_ONLY"
    assert grade_intrinsic_admittance(0.0, 0.0, 0.0, -6.81) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    # Advance 82 assessment cases: rounding CORRECT (above); mixed and
    # averaged quadruples UNKNOWN (above); widening parts/|Y| to
    # +/-0.30 mS merges LOSSLESS into MAGNITUDE_ONLY, which is why the
    # proposal in Question 4 fails.
    assert grade_intrinsic_admittance(19.27, 0.0, 19.27, 0.0, part_tol=0.30, mag_tol=0.30) == "MAGNITUDE_ONLY"
    print("exercise AB intrinsic-admittance grading self-check PASS (18 signatures + UNKNOWN gate)")
    # Exercise AC self-checks: Gamma/tau from admittances match the
    # eta form and browser node; eta-order copy gives -Gamma; |Y|-only
    # and 2Y2 slip signatures; same-medium Gamma=0, tau=1.
    ac_fm = interface_reflection(2.45e9, 5.28, 0.11, 52.7, 1.74)
    ac_mf = interface_reflection(2.45e9, 52.7, 1.74, 5.28, 0.11)
    ac_bm = interface_reflection(2.45e9, 58.2, 2.54, 52.7, 1.74)
    ac_same = interface_reflection(2.45e9, 52.7, 1.74, 52.7, 1.74)
    assert abs(ac_fm["gamma_from_admittance"] - ac_fm["gamma"]) < 1e-12
    assert abs(ac_fm["gamma_from_admittance"]
               - complex(-0.522414, 0.015634)) < 1e-6
    assert abs(ac_fm["tau_from_admittance"] - ac_fm["tau"]) < 1e-12
    assert abs(ac_fm["tau_from_admittance"]
               - complex(0.477586, 0.015634)) < 1e-6
    assert abs(ac_mf["gamma_from_admittance"]
               + ac_fm["gamma_from_admittance"]) < 1e-12
    eta_order = (ac_fm["y2"] - ac_fm["y1"]) / (ac_fm["y2"] + ac_fm["y1"])
    assert abs(eta_order + ac_fm["gamma_from_admittance"]) < 1e-12
    mag_only = ((abs(ac_fm["y1"]) - abs(ac_fm["y2"]))
                / (abs(ac_fm["y1"]) + abs(ac_fm["y2"])))
    assert abs(mag_only - (-0.522239)) < 1e-6
    tau_slip = 2 * ac_fm["y2"] / (ac_fm["y1"] + ac_fm["y2"])
    assert abs(tau_slip - ac_mf["tau"]) < 1e-12
    assert abs(ac_bm["gamma_from_admittance"]
               - complex(0.029891, -0.018041)) < 1e-6
    assert ac_same["gamma_from_admittance"] == 0
    assert ac_same["tau_from_admittance"] == 1
    assert math.isnan(ac_same["gamma_phase_deg"])
    print("exercise AC gamma-from-admittance self-check PASS (fat->muscle -0.522414+j0.015634, tau 0.477586+j0.015634, eta-order copy = -Gamma)")
    # Exercise AD self-checks: each signature grades to itself;
    # rounding is CORRECT; mixed/averaged/near-miss/nan UNKNOWN;
    # on-axis near cluster separates on Re/Im Gamma.
    for name, re, im, power, phase in GAMMA_FROM_ADMITTANCE_SIGNATURES:
        assert grade_gamma_from_admittance(re, im, power, phase) == name, name
    assert grade_gamma_from_admittance(-0.522, 0.016, 27.3, 178.3) == "CORRECT"
    assert grade_gamma_from_admittance(0.522414, -0.015634, 27.32, 178.29) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_gamma_from_admittance(-0.522327, 0.007817, 27.29, 179.14) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_gamma_from_admittance(-0.522414, 0.015634, 27.32, 90.0) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_gamma_from_admittance(math.nan, 0.015634, 27.32, 178.29) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_gamma_from_admittance(-0.519148, 0.0, 26.95, 180.0) == "LOSSLESS"
    assert grade_gamma_from_admittance(-0.519211, 0.002223, 26.96, 179.75) == "SIGMA_AS_EPS_PP"
    assert grade_gamma_from_admittance(-0.522239, 0.0, 27.27, 180.0) == "MAGNITUDE_Y_ONLY"
    assert grade_gamma_from_admittance(-0.520711, 0.0, 27.11, 180.0) == "G_ONLY"
    # Advance 88 assessment cases: rounding CORRECT; mixed eta-order
    # pair at the correct phase and averaged CORRECT/LOSSLESS stay
    # UNKNOWN; G_ONLY is exact, and widening parts/reflected tolerances
    # merges it into MAGNITUDE_Y_ONLY (asserted, never allowed).
    assert grade_gamma_from_admittance(-0.522, 0.016, 27.3, 178.3) == "CORRECT"
    assert grade_gamma_from_admittance(0.522414, -0.015634, 27.32, 178.29) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_gamma_from_admittance(-0.520781, 0.007817, 27.135, 179.145) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_gamma_from_admittance(-0.520711, 0.0, 27.11, 180.0) == "G_ONLY"
    assert grade_gamma_from_admittance(-0.520711, 0.0, 27.11, 180.0, part_tol=0.002, power_tol=0.20) == "MAGNITUDE_Y_ONLY"
    print("exercise AD gamma-from-admittance grading self-check PASS (15 signatures + UNKNOWN gate)")
    # Exercise AE self-checks: Gamma/tau from refractive indices
    # match the eta/Y forms and browser node at mu_r = 1; eta-order
    # copy gives -Gamma; |N|-only, n'-only, kappa-only and conjugated
    # signatures; 2N2 slip is the reverse tau; same-medium Gamma=0,
    # tau=1, phase NaN.
    ae_fm = interface_reflection(2.45e9, 5.28, 0.11, 52.7, 1.74)
    ae_mf = interface_reflection(2.45e9, 52.7, 1.74, 5.28, 0.11)
    ae_bm = interface_reflection(2.45e9, 58.2, 2.54, 52.7, 1.74)
    ae_same = interface_reflection(2.45e9, 52.7, 1.74, 52.7, 1.74)
    assert abs(ae_fm["n1"] - complex(2.3045, -0.1751)) < 1e-4
    assert abs(ae_fm["n2"] - complex(7.3118, -0.8730)) < 1e-4
    assert abs(ae_fm["gamma_from_refractive_index"]
               - ae_fm["gamma"]) < 1e-12
    assert abs(ae_fm["gamma_from_refractive_index"]
               - ae_fm["gamma_from_admittance"]) < 1e-12
    assert abs(ae_fm["gamma_from_refractive_index"]
               - complex(-0.522414, 0.015634)) < 1e-6
    assert abs(ae_fm["tau_from_refractive_index"]
               - ae_fm["tau"]) < 1e-12
    assert abs(ae_fm["tau_from_refractive_index"]
               - complex(0.477586, 0.015634)) < 1e-6
    assert abs(ae_mf["gamma_from_refractive_index"]
               + ae_fm["gamma_from_refractive_index"]) < 1e-12
    eta_order_n = ((ae_fm["n2"] - ae_fm["n1"])
                   / (ae_fm["n2"] + ae_fm["n1"]))
    assert abs(eta_order_n
               + ae_fm["gamma_from_refractive_index"]) < 1e-12
    mag_only_n = ((abs(ae_fm["n1"]) - abs(ae_fm["n2"]))
                  / (abs(ae_fm["n1"]) + abs(ae_fm["n2"])))
    assert abs(mag_only_n - (-0.522239)) < 1e-6
    n_only = ((ae_fm["n1"].real - ae_fm["n2"].real)
              / (ae_fm["n1"].real + ae_fm["n2"].real))
    assert abs(n_only - (-0.520711)) < 1e-6
    kappa_only = (((-ae_fm["n1"].imag) - (-ae_fm["n2"].imag))
                  / ((-ae_fm["n1"].imag) + (-ae_fm["n2"].imag)))
    assert abs(kappa_only - (-0.665859)) < 1e-6
    conjugated = ((ae_fm["n1"].conjugate() - ae_fm["n2"].conjugate())
                  / (ae_fm["n1"].conjugate()
                     + ae_fm["n2"].conjugate()))
    assert abs(conjugated
               - ae_fm["gamma_from_refractive_index"].conjugate()) < 1e-12
    tau_slip_n = 2 * ae_fm["n2"] / (ae_fm["n1"] + ae_fm["n2"])
    assert abs(tau_slip_n - ae_mf["tau"]) < 1e-12
    assert abs(ae_bm["gamma_from_refractive_index"]
               - complex(0.029891, -0.018041)) < 1e-6
    assert ae_same["gamma_from_refractive_index"] == 0
    assert ae_same["tau_from_refractive_index"] == 1
    assert math.isnan(ae_same["gamma_phase_deg"])
    print("exercise AE gamma-from-refractive-index self-check PASS (fat->muscle -0.522414+j0.015634, tau 0.477586+j0.015634, eta/Y/N agree, eta-order copy = -Gamma)")
    # Exercise AF self-checks: each signature grades to itself;
    # rounding is CORRECT; mixed/averaged/near-miss/nan UNKNOWN;
    # on-axis near cluster separates on Re/Im Gamma; EPSILON_AS_N
    # (root dropped) sits far from that cluster.
    for name, re, im, power, phase in GAMMA_FROM_REFRACTIVE_INDEX_SIGNATURES:
        assert grade_gamma_from_refractive_index(re, im, power, phase) == name, name
    assert grade_gamma_from_refractive_index(-0.522, 0.016, 27.3, 178.3) == "CORRECT"
    assert grade_gamma_from_refractive_index(0.522414, -0.015634, 27.32, 178.29) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_gamma_from_refractive_index(-0.671783, 0.014832, 47.38, 178.65) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_gamma_from_refractive_index(-0.522414, 0.015634, 27.32, 90.0) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_gamma_from_refractive_index(math.nan, 0.015634, 27.32, 178.29) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_gamma_from_refractive_index(-0.519148, 0.0, 26.95, 180.0) == "LOSSLESS"
    assert grade_gamma_from_refractive_index(-0.519211, 0.002223, 26.96, 179.75) == "SIGMA_AS_EPS_PP"
    assert grade_gamma_from_refractive_index(-0.522239, 0.0, 27.27, 180.0) == "MAGNITUDE_N_ONLY"
    assert grade_gamma_from_refractive_index(-0.520711, 0.0, 27.11, 180.0) == "N_PRIME_ONLY"
    assert grade_gamma_from_refractive_index(-0.821152, 0.014029, 67.45, 179.02) == "EPSILON_AS_N"
    # Advance 94 assessment cases: rounding CORRECT; epsilon-as-N
    # pair at the correct phase and averaged CORRECT/EPSILON_AS_N
    # stay UNKNOWN; N_PRIME_ONLY is exact, and widening parts/
    # reflected tolerances merges it into MAGNITUDE_N_ONLY
    # (asserted, never allowed).
    assert grade_gamma_from_refractive_index(-0.522, 0.016, 27.3, 178.3) == "CORRECT"
    assert grade_gamma_from_refractive_index(-0.821152, 0.014029, 67.45, 178.29) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_gamma_from_refractive_index(-0.671783, 0.014832, 47.385, 178.655) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_gamma_from_refractive_index(-0.520711, 0.0, 27.11, 180.0) == "N_PRIME_ONLY"
    assert grade_gamma_from_refractive_index(-0.520711, 0.0, 27.11, 180.0, part_tol=0.002, power_tol=0.20) == "MAGNITUDE_N_ONLY"
    print("exercise AF gamma-from-refractive-index grading self-check PASS (16 signatures + UNKNOWN gate)")
    # Exercise AG self-checks: attenuation per wavelength matches
    # browser node; tan-delta ordering (skin/bone pass muscle);
    # identities alpha*lambda = 2*pi*kappa/n', power = field^2,
    # delta/lambda reciprocal; sweep lowest cited at 2.45 GHz;
    # lossless alpha*lambda 0, fractions 1, delta/lambda inf.
    ag_pts = [(58.2, 2.54, 0.9814, 8.52), (38, 1.46, 0.8686, 7.54),
              (11.4, 0.39, 0.7765, 6.74), (52.7, 1.74, 0.7502, 6.52),
              (5.28, 0.11, 0.4774, 4.15)]
    ag_rows = [calculate(2.45e9, e, sg) for e, sg, _, _ in ag_pts]
    for r, (_, _, np_exp, db_exp) in zip(ag_rows, ag_pts):
        assert abs(r["attenuation_np_per_wavelength"] - np_exp) < 0.0001, r
        assert abs(r["attenuation_db_per_wavelength"] - db_exp) < 0.01, r
        assert abs(r["attenuation_np_per_wavelength"]
                   - 2 * math.pi * r["extinction_coefficient"]
                   / r["refractive_index_real"]) < 1e-12, r
        assert abs(r["power_remaining_after_one_wavelength"]
                   - r["field_remaining_after_one_wavelength"] ** 2) < 1e-15, r
        assert abs(r["skin_depth_in_wavelengths"]
                   * r["attenuation_np_per_wavelength"] - 1) < 1e-12, r
    assert (ag_rows[0]["attenuation_np_per_wavelength"]
            > ag_rows[1]["attenuation_np_per_wavelength"]
            > ag_rows[2]["attenuation_np_per_wavelength"]
            > ag_rows[3]["attenuation_np_per_wavelength"]
            > ag_rows[4]["attenuation_np_per_wavelength"])
    ag_m = ag_rows[3]
    assert abs(ag_m["field_remaining_after_one_wavelength"] - 0.4723) < 0.0001
    assert abs(ag_m["power_remaining_after_one_wavelength"] - 0.2231) < 0.0001
    assert abs(ag_m["skin_depth_in_wavelengths"] - 1.333) < 0.001
    # Error signatures: free-space lambda slip, missing 2*pi.
    assert abs(ag_m["attenuation_np_per_m"] * C0 / 2.45e9 - 5.4851) < 0.0001
    assert abs(ag_m["attenuation_np_per_wavelength"] / (2 * math.pi)
               - 0.1194) < 0.0001
    ag_sweep = [(0.90, 55.03, 0.94, 1.0423), (1.80, 53.55, 1.34, 0.7732),
                (2.45, 52.7, 1.74, 0.7502), (3.00, 52.06, 2.14, 0.7624),
                (5.80, 48.485, 4.962, 0.9725)]
    ag_vals = []
    for ghz, e, sg, exp in ag_sweep:
        r = calculate(ghz * 1e9, e, sg)
        assert abs(r["attenuation_np_per_wavelength"] - exp) < 0.0001, r
        ag_vals.append(r["attenuation_np_per_wavelength"])
    assert ag_vals[2] == min(ag_vals)
    ag_lossless = calculate(2.45e9, 52.7, 0)
    assert ag_lossless["attenuation_np_per_wavelength"] == 0
    assert ag_lossless["attenuation_db_per_wavelength"] == 0
    assert ag_lossless["field_remaining_after_one_wavelength"] == 1
    assert ag_lossless["power_remaining_after_one_wavelength"] == 1
    assert math.isinf(ag_lossless["skin_depth_in_wavelengths"])
    print("exercise AG attenuation-per-wavelength self-check PASS (muscle 0.7502 Np/lambda, 6.52 dB/lambda, field 47.23%, power 22.31%, delta 1.333 lambda)")
    # Exercise AH self-checks: each signature grades to itself;
    # rounding is CORRECT; mixed/averaged/near-miss/nan UNKNOWN;
    # near pairs separate on the full quintuple; lossless inf
    # delta/lambda matches only inf, never a large finite value.
    for sig in ATTENUATION_PER_WAVELENGTH_SIGNATURES:
        assert grade_attenuation_per_wavelength(*sig[1:]) == sig[0], sig[0]
    assert grade_attenuation_per_wavelength(0.750, 6.52, 47.2, 22.3, 1.333) == "CORRECT"
    assert grade_attenuation_per_wavelength(5.4851, 6.52, 47.23, 22.31, 1.333) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_attenuation_per_wavelength(3.1177, 27.08, 23.82, 11.16, 0.758) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_attenuation_per_wavelength(0.7529, 6.54, 47.10, 22.19, 1.328) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_attenuation_per_wavelength(math.nan, 6.52, 47.23, 22.31, 1.333) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_attenuation_per_wavelength(0.7556, 6.56, 46.97, 22.07, 1.323) == "LOSSLESS_LAMBDA"
    assert grade_attenuation_per_wavelength(0.1037, 0.90, 90.15, 81.27, 9.643) == "SIGMA_AS_EPS_PP"
    assert grade_attenuation_per_wavelength(0.1194, 1.04, 88.75, 78.76, 8.376) == "MISSING_2PI"
    assert grade_attenuation_per_wavelength(1.4419, 12.52, 23.65, 5.59, 0.694) == "DOUBLE_COUNT"
    assert grade_attenuation_per_wavelength(0.0, 0.0, 100.0, 100.0, 999.0) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    print("exercise AH attenuation-per-wavelength grading self-check PASS (20 signatures + UNKNOWN gate)")
    # Advance 100 assessment cases: mixed lossless-lambda alpha
    # beside correct derived fields and the CORRECT/LOSSLESS_LAMBDA
    # average stay UNKNOWN; widening every tolerance merges
    # LOSSLESS_LAMBDA into CORRECT (asserted, so it fails).
    assert grade_attenuation_per_wavelength(0.7556, 6.52, 47.23, 22.31, 1.333) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_attenuation_per_wavelength(0.7556, 6.56, 46.97, 22.07, 1.323,
                                            np_tol=0.006, db_tol=0.10,
                                            percent_tol=0.30,
                                            delta_tol=0.015) == "CORRECT"
    # Exercise AI self-checks: wavelength in the medium matches
    # browser node; lambda ordering reverses beta/n', cycles/m
    # follows beta; identities compression = n', cycles*2*pi =
    # beta, half/quarter exact; sweep ratio 6.038 not 6.444;
    # lossless lambda near-miss separates at 3 decimals.
    ai_pts = [(5.28, 0.11, 53.0983), (11.4, 0.39, 35.9634),
              (38, 1.46, 19.6595), (52.7, 1.74, 16.7352),
              (58.2, 2.54, 15.8427)]
    ai_rows = [calculate(2.45e9, e, sg) for e, sg, _ in ai_pts]
    for r, (_, _, mm_exp) in zip(ai_rows, ai_pts):
        assert abs(r["wavelength_in_medium_m"] * 1000 - mm_exp) < 0.001, r
        assert abs(r["half_wavelength_in_medium_m"] * 2
                   - r["wavelength_in_medium_m"]) < 1e-15, r
        assert abs(r["quarter_wavelength_in_medium_m"] * 4
                   - r["wavelength_in_medium_m"]) < 1e-15, r
        assert abs(r["wavelength_compression_ratio"]
                   - r["refractive_index_real"]) < 1e-6, r
        assert abs(r["cycles_per_metre"] * 2 * math.pi
                   - r["phase_constant_rad_per_m"]) < 1e-9, r
        assert abs(r["wavelength_free_space_m"] * 1000 - 122.3643) < 0.001, r
    assert all(ai_rows[i]["wavelength_in_medium_m"]
               > ai_rows[i + 1]["wavelength_in_medium_m"]
               for i in range(4))
    assert all(ai_rows[i]["cycles_per_metre"]
               < ai_rows[i + 1]["cycles_per_metre"] for i in range(4))
    ai_m = ai_rows[3]
    assert abs(ai_m["half_wavelength_in_medium_m"] * 1000 - 8.3676) < 0.001
    assert abs(ai_m["quarter_wavelength_in_medium_m"] * 1000 - 4.1838) < 0.001
    assert abs(ai_m["wavelength_compression_ratio"] - 7.3118) < 0.001
    assert abs(ai_m["cycles_per_metre"] - 59.7542) < 0.001
    assert abs(ai_rows[0]["wavelength_in_medium_m"]
               / ai_rows[4]["wavelength_in_medium_m"] - 3.3516) < 0.001
    ai_sweep = [(0.90, 55.03, 0.94, 44.2812), (1.80, 53.55, 1.34, 22.5868),
                (2.45, 52.7, 1.74, 16.7352), (3.00, 52.06, 2.14, 13.7476),
                (5.80, 48.485, 4.962, 7.3337)]
    ai_vals = []
    for ghz, e, sg, exp in ai_sweep:
        r = calculate(ghz * 1e9, e, sg)
        assert abs(r["wavelength_in_medium_m"] * 1000 - exp) < 0.001, r
        ai_vals.append(r["wavelength_in_medium_m"])
    assert abs(ai_vals[0] / ai_vals[4] - 6.038) < 0.005
    # Error signatures: missing 2*pi, lossless near-miss.
    assert abs(1000 / ai_m["phase_constant_rad_per_m"] - 2.6635) < 0.001
    ai_lossless = calculate(2.45e9, 52.7, 0)
    assert abs(ai_lossless["wavelength_in_medium_m"] * 1000 - 16.8558) < 0.001
    assert abs(ai_lossless["wavelength_compression_ratio"]
               - math.sqrt(52.7)) < 1e-6
    print("exercise AI wavelength-in-medium self-check PASS (muscle lambda 16.74 mm, lambda/2 8.37, lambda/4 4.18, compression 7.3118, 59.75 cycles/m)")
    # Exercise AJ self-checks: each signature grades to itself;
    # rounding is CORRECT; mixed/averaged/nan UNKNOWN; near pair
    # lossless/sigma-as-epspp separates only on alpha.
    for sig in WAVELENGTH_SIGNATURES:
        assert grade_wavelength_in_medium(*sig[1:]) == sig[0], sig[0]
    assert grade_wavelength_in_medium(16.74, 8.37, 4.18, 7.31, 59.75, 44.83) == "CORRECT"
    assert grade_wavelength_in_medium(16.8558, 8.3676, 4.1838, 7.3118, 59.7542, 44.8257) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_wavelength_in_medium(16.7955, 8.3978, 4.1989, 7.2857, 59.5405, 22.4129) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_wavelength_in_medium(math.nan, 8.3676, 4.1838, 7.3118, 59.7542, 44.8257) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_wavelength_in_medium(16.8558, 8.4279, 4.2139, 7.2595, 59.3268, 0.0) == "LOSSLESS_LAMBDA"
    assert grade_wavelength_in_medium(16.8535, 8.4268, 4.2134, 7.2605, 59.3348, 6.1529) == "SIGMA_AS_EPS_PP"
    # Widening lambda alone cannot merge lossless into CORRECT
    # while alpha is filed (0 beside 44.8257).
    assert grade_wavelength_in_medium(16.8558, 8.4279, 4.2139, 7.2595, 59.3268, 0.0,
                                      lambda_tol=0.13) == "LOSSLESS_LAMBDA"
    print("exercise AJ wavelength-in-medium grading self-check PASS (23 signatures + UNKNOWN gate)")
    # Exercise AK self-checks: phase delay matches browser node;
    # delay ordering follows n'/beta (reverse of lambda), k0 and
    # T tissue-invariant; identities beta = n'*k0, alpha =
    # kappa*k0, lambda/vp = T, delay/free-space = n'; sweep k0
    # ratio 6.444 but delay ratio 1.0673; lossless/sigma near pair.
    ak_pts = [(58.2, 2.54, 25.7634), (52.7, 1.74, 24.3895),
              (38, 1.46, 20.7616), (11.4, 0.39, 11.3494),
              (5.28, 0.11, 7.6869)]
    ak_rows = [calculate(2.45e9, e, sg) for e, sg, _ in ak_pts]
    for r, (_, _, ns_exp) in zip(ak_rows, ak_pts):
        assert abs(r["phase_delay_per_metre_s"] * 1e9 - ns_exp) < 0.001, r
        assert abs(r["phase_delay_per_mm_s"] * 1e12 - ns_exp) < 0.001, r
        assert abs(r["free_space_wavenumber_rad_per_m"] - 51.3482) < 0.001, r
        assert abs(r["period_s"] * 1e9 - 0.4082) < 0.001, r
        assert abs(r["phase_delay_per_wavelength_s"]
                   - r["period_s"]) < 1e-18, r
        assert abs(r["refractive_index_real"]
                   * r["free_space_wavenumber_rad_per_m"]
                   - r["phase_constant_rad_per_m"]) < 1e-6, r
        assert abs(r["extinction_coefficient"]
                   * r["free_space_wavenumber_rad_per_m"]
                   - r["attenuation_np_per_m"]) < 1e-6, r
        assert abs(r["phase_delay_per_metre_s"]
                   / r["phase_delay_free_space_per_metre_s"]
                   - r["refractive_index_real"]) < 1e-6, r
    assert all(ak_rows[i]["phase_delay_per_metre_s"]
               > ak_rows[i + 1]["phase_delay_per_metre_s"]
               for i in range(4))
    ak_m = ak_rows[1]
    assert abs(ak_m["phase_delay_free_space_per_metre_s"] * 1e9
               - 3.3356) < 0.001
    assert abs(ak_rows[0]["phase_delay_per_metre_s"]
               / ak_rows[1]["phase_delay_per_metre_s"] - 1.0563) < 0.001
    assert abs(ak_rows[0]["phase_delay_per_metre_s"]
               / ak_rows[4]["phase_delay_per_metre_s"] - 3.3516) < 0.001
    ak_sweep = [(0.90, 55.03, 0.94, 18.8626, 1.1111, 25.0922),
                (1.80, 53.55, 1.34, 37.7252, 0.5556, 24.5964),
                (2.45, 52.7, 1.74, 51.3482, 0.4082, 24.3895),
                (3.00, 52.06, 2.14, 62.8754, 0.3333, 24.2467),
                (5.80, 48.485, 4.962, 121.5590, 0.1724, 23.5098)]
    ak_k0, ak_delay = [], []
    for ghz, e, sg, k0_exp, t_exp, d_exp in ak_sweep:
        r = calculate(ghz * 1e9, e, sg)
        assert abs(r["free_space_wavenumber_rad_per_m"] - k0_exp) < 0.001, r
        assert abs(r["period_s"] * 1e9 - t_exp) < 0.001, r
        assert abs(r["phase_delay_per_metre_s"] * 1e9 - d_exp) < 0.001, r
        ak_k0.append(r["free_space_wavenumber_rad_per_m"])
        ak_delay.append(r["phase_delay_per_metre_s"])
    assert abs(ak_k0[4] / ak_k0[0] - 6.444) < 0.005
    assert abs(ak_delay[0] / ak_delay[4] - 1.0673) < 0.001
    # Error signatures: lossless/sigma near pair, period slips.
    ak_lossless = calculate(2.45e9, 52.7, 0)
    assert abs(ak_lossless["phase_delay_per_metre_s"] * 1e9
               - 24.2150) < 0.001
    assert ak_lossless["attenuation_np_per_m"] == 0
    # sigma filed as eps'': eps'' = 1.74, so sigma_eff = 1.74*omega*eps0.
    ak_sigma = calculate(2.45e9, 52.7, 1.74 * 2 * math.pi * 2.45e9 * EPS0)
    assert abs(ak_sigma["phase_delay_per_metre_s"] * 1e9 - 24.2183) < 0.001
    assert abs(1 / (2 * math.pi * 2.45e9) * 1e9 - 0.0650) < 0.001
    assert abs(2 * math.pi / 2.45 - 2.5646) < 0.001
    print("exercise AK phase-delay self-check PASS (muscle delay 24.3895 ns/m = 24.3895 ps/mm, k0 51.3482 rad/m, T 0.4082 ns, lambda/vp = T)")
    # Exercise AL self-checks: each signature grades to itself;
    # rounding is CORRECT; mixed/averaged/nan UNKNOWN; near pair
    # lossless/sigma-as-epspp separates only on alpha.
    for sig in PHASE_DELAY_SIGNATURES:
        assert grade_phase_delay(*sig[1:]) == sig[0], sig[0]
    assert grade_phase_delay(24.39, 24.39, 51.35, 0.41, 0.41, 44.83) == "CORRECT"
    assert grade_phase_delay(24.2150, 24.3895, 51.3482, 0.4082, 0.4082, 44.8257) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_phase_delay(24.3023, 24.3023, 51.3482, 0.4082, 0.4082, 22.4129) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_phase_delay(math.nan, 24.3895, 51.3482, 0.4082, 0.4082, 44.8257) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_phase_delay(24.2150, 24.2150, 51.3482, 0.4082, 0.4082, 0.0) == "LOSSLESS_DELAY"
    assert grade_phase_delay(24.2183, 24.2183, 51.3482, 0.4082, 0.4082, 6.1529) == "SIGMA_AS_EPS_PP"
    # Widening delay alone cannot merge lossless into CORRECT
    # while alpha is filed (0 beside 44.8257).
    assert grade_phase_delay(24.2150, 24.2150, 51.3482, 0.4082, 0.4082, 0.0,
                             delay_tol=0.20) == "LOSSLESS_DELAY"
    print("exercise AL phase-delay grading self-check PASS (21 signatures + UNKNOWN gate)")
    # Advance 112 assessment self-checks: rounding CORRECT; mixed
    # lossless delay beside correct fields UNKNOWN; averaged
    # CORRECT/LOSSLESS_DELAY UNKNOWN; lossless exact, widening
    # delay alone cannot merge it into CORRECT while alpha filed.
    assert grade_phase_delay(24.39, 24.39, 51.35, 0.41, 0.41, 44.83) == "CORRECT"
    assert grade_phase_delay(24.2150, 24.3895, 51.3482, 0.4082, 0.4082, 44.8257) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_phase_delay(24.3023, 24.3023, 51.3482, 0.4082, 0.4082, 22.4129) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_phase_delay(24.2150, 24.2150, 51.3482, 0.4082, 0.4082, 0.0, delay_tol=0.20) == "LOSSLESS_DELAY"
    # Exercise AM self-checks: charge relaxation matches browser
    # node; tau ordering is Q ordering (reverse tan delta), fat
    # only tau > T; identities omega*tau = Q, T/tau = 2*pi*tan,
    # formal f_r = f*tan; sweep tau falls, omega*tau max 2.45 GHz
    # cited; lossless inf/0, double-count halves, sigma-as-epspp
    # gross, GHz-as-MHz tau unchanged / omega*tau collapses.
    am_pts = [(5.28, 0.11, 425.0010, 6.5424, 0.3745),
              (52.7, 1.74, 268.1699, 4.1282, 0.5935),
              (11.4, 0.39, 258.8147, 3.9841, 0.6149),
              (38, 1.46, 230.4515, 3.5475, 0.6906),
              (58.2, 2.54, 202.8794, 3.1231, 0.7845)]
    am_rows = [calculate(2.45e9, e, sg) for e, sg, _, _, _ in am_pts]
    for r, (_, _, tau_exp, wt_exp, fr_exp) in zip(am_rows, am_pts):
        assert abs(r["charge_relaxation_time_s"] * 1e12
                   - tau_exp) < 0.001, r
        assert abs(r["charge_relaxation_omega_tau"] - wt_exp) < 0.001, r
        assert abs(r["formal_relaxation_frequency_hz"] / 1e9
                   - fr_exp) < 0.001, r
        assert abs(r["charge_relaxation_omega_tau"]
                   - r["quality_factor"]) < 1e-9, r
        assert abs(r["period_s"] / r["charge_relaxation_time_s"]
                   - 2 * math.pi * r["effective_loss_tangent"]) < 1e-9, r
        assert abs(r["formal_relaxation_frequency_hz"]
                   - 2.45e9 * r["effective_loss_tangent"]) < 1e-3, r
    assert all(am_rows[i]["charge_relaxation_time_s"]
               > am_rows[i + 1]["charge_relaxation_time_s"]
               for i in range(4))
    assert am_rows[0]["charge_relaxation_time_s"] > am_rows[0]["period_s"]
    assert all(r["charge_relaxation_time_s"] < r["period_s"]
               for r in am_rows[1:])
    assert abs(am_rows[0]["charge_relaxation_time_s"]
               / am_rows[4]["charge_relaxation_time_s"] - 2.0949) < 0.001
    assert abs(am_rows[1]["charge_relaxation_time_s"]
               / am_rows[2]["charge_relaxation_time_s"] - 1.0361) < 0.001
    am_sweep = [(0.90, 55.03, 0.94, 518.35, 2.9312),
                (1.80, 53.55, 1.34, 353.84, 4.0018),
                (2.45, 52.7, 1.74, 268.17, 4.1282),
                (3.00, 52.06, 2.14, 215.40, 4.0601),
                (5.80, 48.485, 4.962, 86.52, 3.1529)]
    am_tau, am_wt = [], []
    for ghz, e, sg, tau_exp, wt_exp in am_sweep:
        r = calculate(ghz * 1e9, e, sg)
        assert abs(r["charge_relaxation_time_s"] * 1e12
                   - tau_exp) < 0.01, r
        assert abs(r["charge_relaxation_omega_tau"] - wt_exp) < 0.001, r
        am_tau.append(r["charge_relaxation_time_s"])
        am_wt.append(r["charge_relaxation_omega_tau"])
    assert all(am_tau[i] > am_tau[i + 1] for i in range(4))
    assert am_wt[2] == max(am_wt)
    am_lossless = calculate(2.45e9, 52.7, 0)
    assert am_lossless["charge_relaxation_time_s"] == math.inf
    assert am_lossless["charge_relaxation_omega_tau"] == math.inf
    assert am_lossless["formal_relaxation_frequency_hz"] == 0
    am_double = calculate(2.45e9, 52.7, 2 * 1.74)
    assert abs(am_double["charge_relaxation_time_s"] * 1e12
               - 134.0850) < 0.001
    am_sigma = calculate(2.45e9, 52.7,
                         1.74 * 2 * math.pi * 2.45e9 * EPS0)
    assert abs(am_sigma["charge_relaxation_time_s"] * 1e12
               - 1967.5030) < 0.001
    am_ghz_mhz = calculate(2.45e6, 52.7, 1.74)
    assert abs(am_ghz_mhz["charge_relaxation_time_s"]
               - am_rows[1]["charge_relaxation_time_s"]) < 1e-18
    assert abs(am_ghz_mhz["charge_relaxation_omega_tau"]
               - 0.0041) < 0.0001
    assert abs(EPS0 / 1.74 * 1e12 - 5.0886) < 0.001
    assert abs(1 / (2 * math.pi * 2.45e9) * 1e12 - 64.9612) < 0.001
    print("exercise AM charge-relaxation self-check PASS (muscle tau 268.1699 ps, omega*tau 4.1282 = Q, formal f_r 0.5935 GHz)")
    # Exercise AN self-checks: every signature grades to itself;
    # rounding is CORRECT; mixed/averaged/nan stay UNKNOWN.
    for sig in CHARGE_RELAXATION_SIGNATURES:
        assert grade_charge_relaxation(*sig[1:]) == sig[0], sig[0]
    assert grade_charge_relaxation(268.17, 4.13, 0.594) == "CORRECT"
    assert grade_charge_relaxation(275.9259, 4.1282, 0.5935) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_charge_relaxation(201.1275, 3.0961, 0.8902) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_charge_relaxation(math.nan, 4.1282, 0.5935) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_charge_relaxation(268.1699, 0.2422, 0.5935) == "OMEGA_TAU_INVERTED"
    assert grade_charge_relaxation(268.1699, 0.0041, 0.5935) == "GHZ_AS_MHZ"
    # Advance 118 assessment cases: rounding CORRECT, mixed and
    # averaged UNKNOWN, |eps| exact label; widening tau alone
    # cannot merge MAGNITUDE_EPS into CORRECT.
    assert grade_charge_relaxation(275.9259, 4.2475, 0.5768) == "MAGNITUDE_EPS"
    assert grade_charge_relaxation(275.9259, 4.2475, 0.5768,
                                   tau_tol=8) == "MAGNITUDE_EPS"
    print("exercise AN charge-relaxation grading self-check PASS (22 signatures, UNKNOWN gate)")
    # Exercise AO self-checks: conduction vs displacement current
    # matches browser node; |J| ordering is |eps| ordering (bone
    # ratio passes muscle), phase reverses loss angle (fat
    # closest to 90); identities J_c/J_d = tan delta, J_d/J_c =
    # Q, phase + loss angle = 90; sweep |J| rises, ratio lowest
    # 2.45 GHz cited; lossless 0/inf/90, scalar-sum signature,
    # double-count doubles J_c only, GHz-as-MHz J_c unmoved.
    ao_pts = [(58.2, 2.54, 2.5400, 7.9326, 8.3294, 0.3202, 72.2451),
              (52.7, 1.74, 1.7400, 7.1830, 7.3907, 0.2422, 76.3830),
              (38, 1.46, 1.4600, 5.1794, 5.3812, 0.2819, 74.2576),
              (11.4, 0.39, 0.3900, 1.5538, 1.6020, 0.2510, 75.9101),
              (5.28, 0.11, 0.1100, 0.7197, 0.7280, 0.1528, 81.3096)]
    ao_rows = [calculate(2.45e9, e, sg) for e, sg, *_ in ao_pts]
    for r, (_, sg, jc, jd, jmag, ratio_exp, phase_exp) in zip(ao_rows, ao_pts):
        assert abs(r["conduction_current_density_per_unit_e_field"]
                   - jc) < 0.0001, r
        assert abs(r["conduction_current_density_per_unit_e_field"]
                   - sg) < 1e-12, r
        assert abs(r["displacement_current_density_per_unit_e_field"]
                   - jd) < 0.0001, r
        assert abs(r["total_current_density_magnitude_per_unit_e_field"]
                   - jmag) < 0.0001, r
        assert abs(r["conduction_to_displacement_ratio"]
                   - ratio_exp) < 0.0001, r
        assert abs(r["total_current_phase_deg"] - phase_exp) < 0.0001, r
        assert abs(r["conduction_to_displacement_ratio"]
                   - r["effective_loss_tangent"]) < 1e-12, r
        assert abs(r["displacement_to_conduction_ratio"]
                   - r["quality_factor"]) < 1e-9, r
        assert abs(r["total_current_phase_deg"]
                   + r["loss_angle_deg"] - 90) < 1e-9, r
        assert (r["displacement_current_density_per_unit_e_field"]
                > r["conduction_current_density_per_unit_e_field"]), r
    assert all(ao_rows[i]["total_current_density_magnitude_per_unit_e_field"]
               > ao_rows[i + 1]["total_current_density_magnitude_per_unit_e_field"]
               for i in range(4))
    assert (ao_rows[3]["conduction_to_displacement_ratio"]
            > ao_rows[1]["conduction_to_displacement_ratio"])
    assert ao_rows[4]["total_current_phase_deg"] == max(
        r["total_current_phase_deg"] for r in ao_rows)
    assert abs(ao_rows[0]["total_current_density_magnitude_per_unit_e_field"]
               / ao_rows[4]["total_current_density_magnitude_per_unit_e_field"]
               - 11.4415) < 0.001
    ao_sweep = [(0.90, 55.03, 0.94, 2.7553, 2.9112, 0.3412),
                (1.80, 53.55, 1.34, 5.3624, 5.5273, 0.2499),
                (2.45, 52.7, 1.74, 7.1830, 7.3907, 0.2422),
                (3.00, 52.06, 2.14, 8.6887, 8.9483, 0.2463),
                (5.80, 48.485, 4.962, 15.6446, 16.4126, 0.3172)]
    ao_jmag, ao_ratio = [], []
    for ghz, e, sg, jd_exp, jmag_exp, ratio_exp in ao_sweep:
        r = calculate(ghz * 1e9, e, sg)
        assert abs(r["displacement_current_density_per_unit_e_field"]
                   - jd_exp) < 0.0001, r
        assert abs(r["total_current_density_magnitude_per_unit_e_field"]
                   - jmag_exp) < 0.0001, r
        assert abs(r["conduction_to_displacement_ratio"]
                   - ratio_exp) < 0.0001, r
        ao_jmag.append(r["total_current_density_magnitude_per_unit_e_field"])
        ao_ratio.append(r["conduction_to_displacement_ratio"])
    assert all(ao_jmag[i] < ao_jmag[i + 1] for i in range(4))
    assert ao_ratio[2] == min(ao_ratio)
    ao_lossless = calculate(2.45e9, 52.7, 0)
    assert ao_lossless["conduction_current_density_per_unit_e_field"] == 0
    assert ao_lossless["conduction_to_displacement_ratio"] == 0
    assert ao_lossless["displacement_to_conduction_ratio"] == math.inf
    assert abs(ao_lossless["total_current_phase_deg"] - 90) < 1e-9
    ao_muscle = ao_rows[1]
    assert abs(ao_muscle["conduction_current_density_per_unit_e_field"]
               + ao_muscle["displacement_current_density_per_unit_e_field"]
               - 8.9230) < 0.0001
    ao_double = calculate(2.45e9, 52.7, 2 * 1.74)
    assert abs(ao_double["conduction_current_density_per_unit_e_field"]
               - 3.4800) < 1e-12
    assert abs(ao_double["displacement_current_density_per_unit_e_field"]
               - ao_muscle["displacement_current_density_per_unit_e_field"]) < 1e-12
    ao_ghz_mhz = calculate(2.45e6, 52.7, 1.74)
    assert abs(ao_ghz_mhz["conduction_current_density_per_unit_e_field"]
               - 1.7400) < 1e-12
    assert abs(ao_ghz_mhz["displacement_current_density_per_unit_e_field"]
               - 0.0072) < 0.0001
    assert abs(ao_ghz_mhz["conduction_to_displacement_ratio"]
               - 242.2389) < 0.001
    print("exercise AO conduction-displacement self-check PASS (muscle Jc 1.7400, Jd 7.1830, |J| 7.3907, phase 76.3830)")
    # Exercise AP self-checks: every signature grades to itself;
    # rounding is CORRECT; mixed, averaged, and nan are UNKNOWN.
    for sig in CONDUCTION_DISPLACEMENT_SIGNATURES:
        assert grade_conduction_displacement(*sig[1:]) == sig[0], sig[0]
    assert grade_conduction_displacement(
        1.74, 7.18, 7.39, 0.242, 76.38) == "CORRECT"
    assert grade_conduction_displacement(
        1.7400, 7.3907, 7.3907, 0.2422, 76.3830) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_conduction_displacement(
        1.7400, 7.1830, 8.1569, 0.2422, 76.3830) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_conduction_displacement(
        math.nan, 7.1830, 7.3907, 0.2422, 76.3830) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_conduction_displacement(
        1.7400, 7.3907, 7.5928, 0.2354, 76.7521) == "MAGNITUDE_EPS"
    assert grade_conduction_displacement(
        1.7400, 0.0072, 1.7400, 242.2389, 0.2365) == "GHZ_AS_MHZ"
    # Advance 124 assessment cases: rounding CORRECT, mixed and
    # averaged UNKNOWN, |eps| exact label; widening currents alone
    # cannot merge MAGNITUDE_EPS into CORRECT.
    assert grade_conduction_displacement(
        1.7400, 7.3907, 7.5928, 0.2354, 76.7521,
        current_tol=0.25) == "MAGNITUDE_EPS"
    print("exercise AP conduction-displacement grading self-check PASS (23 signatures, CORRECT 1.7400/7.1830/7.3907/0.2422/76.3830)")
    # Exercise AQ self-checks: complex Poynting matches browser
    # node; Re ordering is n' ordering (blood/fat 3.3516, not
    # sigma ratio), skin/bone Im/Re pass muscle, phase = eta
    # phase (blood highest, fat lowest); identities S_c=conj(Y),
    # <S>=Re, Im/Re=kappa/n', 2*alpha*Re=sigma; sweep Re falls
    # while sigma rises, Im lowest 2.45 GHz cited; lossless
    # Im/phase/ratio 0, peak half, double-count, GHz-as-MHz.
    aq_pts = [(58.2, 2.54, 20.5019, 3.2022, 20.7505, 8.8774, 0.1562),
              (52.7, 1.74, 19.4085, 2.3172, 19.5464, 6.8085, 0.1194),
              (38, 1.46, 16.5216, 2.2841, 16.6787, 7.8712, 0.1382),
              (11.4, 0.39, 9.0316, 1.1161, 9.1003, 7.0449, 0.1236),
              (5.28, 0.11, 6.1171, 0.4648, 6.1347, 4.3452, 0.0760)]
    aq_rows = [calculate(2.45e9, e, sg) for e, sg, *_ in aq_pts]
    for r, (_, sg, re_exp, im_exp, mag_exp, phase_exp,
            ratio_exp) in zip(aq_rows, aq_pts):
        assert abs(r["complex_poynting_real_per_unit_rms_e_field_w_per_m2"]
                   * 1000 - re_exp) < 0.0001, r
        assert abs(r["complex_poynting_imag_per_unit_rms_e_field_w_per_m2"]
                   * 1000 - im_exp) < 0.0001, r
        assert abs(
            r["complex_poynting_magnitude_per_unit_rms_e_field_w_per_m2"]
            * 1000 - mag_exp) < 0.0001, r
        assert abs(r["complex_poynting_phase_deg"] - phase_exp) < 0.0001, r
        assert abs(r["reactive_to_real_poynting_ratio"]
                   - ratio_exp) < 0.0001, r
        assert r["time_average_power_density_per_unit_rms_e_field_w_per_m2"] == \
            r["complex_poynting_real_per_unit_rms_e_field_w_per_m2"], r
        assert r["complex_poynting_real_per_unit_rms_e_field_w_per_m2"] == \
            r["intrinsic_admittance_real_s"], r
        assert r["complex_poynting_imag_per_unit_rms_e_field_w_per_m2"] == \
            -r["intrinsic_admittance_imag_s"], r
        assert abs(r["complex_poynting_phase_deg"]
                   - r["intrinsic_impedance_phase_deg"]) < 1e-12, r
        assert abs(r["reactive_to_real_poynting_ratio"]
                   - r["extinction_coefficient"]
                   / r["refractive_index_real"]) < 1e-12, r
        assert abs(2 * r["attenuation_np_per_m"]
                   * r["complex_poynting_real_per_unit_rms_e_field_w_per_m2"]
                   - sg) < 1e-9, r
    assert all(
        aq_rows[i]["complex_poynting_real_per_unit_rms_e_field_w_per_m2"]
        > aq_rows[i + 1]["complex_poynting_real_per_unit_rms_e_field_w_per_m2"]
        for i in range(4))
    assert (aq_rows[2]["reactive_to_real_poynting_ratio"]
            > aq_rows[1]["reactive_to_real_poynting_ratio"]
            and aq_rows[3]["reactive_to_real_poynting_ratio"]
            > aq_rows[1]["reactive_to_real_poynting_ratio"])
    assert aq_rows[0]["complex_poynting_phase_deg"] == max(
        r["complex_poynting_phase_deg"] for r in aq_rows)
    assert aq_rows[4]["complex_poynting_phase_deg"] == min(
        r["complex_poynting_phase_deg"] for r in aq_rows)
    assert abs(
        aq_rows[0]["complex_poynting_real_per_unit_rms_e_field_w_per_m2"]
        / aq_rows[4]["complex_poynting_real_per_unit_rms_e_field_w_per_m2"]
        - 3.3516) < 0.0001
    aq_sweep = [(0.90, 55.03, 0.94, 19.9677, 3.3124),
                (1.80, 53.55, 1.34, 19.5732, 2.4085),
                (2.45, 52.7, 1.74, 19.4085, 2.3172),
                (3.00, 52.06, 2.14, 19.2949, 2.3412),
                (5.80, 48.485, 4.962, 18.7085, 2.8958)]
    aq_re, aq_im = [], []
    for ghz, e, sg, re_exp, im_exp in aq_sweep:
        r = calculate(ghz * 1e9, e, sg)
        assert abs(r["complex_poynting_real_per_unit_rms_e_field_w_per_m2"]
                   * 1000 - re_exp) < 0.0001, r
        assert abs(r["complex_poynting_imag_per_unit_rms_e_field_w_per_m2"]
                   * 1000 - im_exp) < 0.0001, r
        aq_re.append(r["complex_poynting_real_per_unit_rms_e_field_w_per_m2"])
        aq_im.append(r["complex_poynting_imag_per_unit_rms_e_field_w_per_m2"])
    assert all(aq_re[i] > aq_re[i + 1] for i in range(4))
    assert aq_im[2] == min(aq_im)
    aq_lossless = calculate(2.45e9, 52.7, 0)
    assert abs(aq_lossless[
        "complex_poynting_real_per_unit_rms_e_field_w_per_m2"]
        * 1000 - 19.2697) < 0.0001
    assert aq_lossless[
        "complex_poynting_imag_per_unit_rms_e_field_w_per_m2"] == 0
    assert aq_lossless["complex_poynting_phase_deg"] == 0
    assert aq_lossless["reactive_to_real_poynting_ratio"] == 0
    aq_muscle = aq_rows[1]
    assert abs(aq_muscle[
        "complex_poynting_real_per_unit_rms_e_field_w_per_m2"]
        * 500 - 9.7043) < 0.0001
    aq_double = calculate(2.45e9, 52.7, 2 * 1.74)
    assert abs(aq_double[
        "complex_poynting_imag_per_unit_rms_e_field_w_per_m2"]
        * 1000 - 4.5433) < 0.0001
    assert abs(aq_double["complex_poynting_phase_deg"] - 12.9246) < 0.0001
    aq_ghz_mhz = calculate(2.45e6, 52.7, 1.74)
    assert abs(aq_ghz_mhz[
        "complex_poynting_real_per_unit_rms_e_field_w_per_m2"]
        * 1000 - 212.5094) < 0.001
    assert abs(aq_ghz_mhz["complex_poynting_phase_deg"] - 44.8817) < 0.0001
    print("exercise AQ complex-Poynting self-check PASS (muscle 19.4085+j2.3172 mW/m2 per (V/m)^2, phase +6.8085)")
    for label, f, eps_r, sigma, rho, source in POINTS:
        r = calculate(f, eps_r, sigma)
        print(
            f"{label} @ {f/1e9:.2f} GHz [{source}]: eps'={eps_r} sigma={sigma} "
            f"eps''={r['eps_double_prime']:.4f} tan_eff={r['effective_loss_tangent']:.4f} "
            f"alpha={r['attenuation_np_per_m']:.2f} Np/m "
            f"skin_depth={r['skin_depth_m']*1000:.2f} mm "
            f"lambda_medium={r['wavelength_in_medium_m']*1000:.2f} mm "
            f"beta={r['phase_constant_rad_per_m']:.2f} rad/m "
            f"vp={r['phase_velocity_m_per_s']/1e6:.2f} Mm/s"
        )
    print("Blood @ 5.80 GHz: UNAVAILABLE (no verified point; not interpolated)")
    print("Mode: REAL_PUBLISHED_DATA_AND_COMPUTATION, external_actions_enabled=false, live RF UNAVAILABLE")


if __name__ == "__main__":
    main()
