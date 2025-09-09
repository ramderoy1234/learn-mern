import { toast } from "react-hot-toast"

import { setLoading, setToken } from "../../slices/authSlice"
import { resetCart } from "../../slices/cartSlice"
import { setUser } from "../../slices/profileSlice"
import { apiConnector } from "../apiConnector"
import { endpoints } from "../apis"

const {
  SENDOTP_API,
  SIGNUP_API,
  LOGIN_API,
  RESETPASSTOKEN_API,
  RESETPASSWORD_API,
} = endpoints

const msgFrom = (err, fallback) =>
  err?.response?.data?.message ||
  err?.message ||
  fallback

// ================ send Otp ================
export function sendOtp(email, navigate) {
  return async (dispatch) => {
    const toastId = toast.loading("Loading...")
    dispatch(setLoading(true))

    try {
      const res = await apiConnector("POST", SENDOTP_API, {
        email,
        checkUserPresent: true,
      })

      // Treat any non-200 as failure; handle empty body safely
      if (res.status !== 200 || !res.data?.success) {
        throw new Error(
          res.data?.message ||
            (res.status === 404
              ? "Route not found. Check /api/v1/auth/sendotp on the server."
              : "Failed to send OTP")
        )
      }

      toast.success("OTP Sent Successfully")
      navigate("/verify-email")
    } catch (err) {
      console.log("SENDOTP API ERROR --> ", err)
      toast.error(msgFrom(err, "Could not send OTP"))
    } finally {
      dispatch(setLoading(false))
      toast.dismiss(toastId)
    }
  }
}

// ================ sign Up ================
export function signUp(
  accountType,
  firstName,
  lastName,
  email,
  password,
  confirmPassword,
  otp,
  navigate
) {
  return async (dispatch) => {
    const toastId = toast.loading("Loading...")
    dispatch(setLoading(true))

    try {
      const res = await apiConnector("POST", SIGNUP_API, {
        accountType,
        firstName,
        lastName,
        email,
        password,
        confirmPassword,
        otp,
      })

      if (res.status !== 200 || !res.data?.success) {
        throw new Error(res.data?.message || "Signup failed")
      }

      toast.success("Signup Successful")
      navigate("/login")
    } catch (err) {
      console.log("SIGNUP API ERROR --> ", err)
      // If server distinguishes OTP problems, it’ll send a message; otherwise fallback:
      toast.error(msgFrom(err, "Invalid OTP"))
    } finally {
      dispatch(setLoading(false))
      toast.dismiss(toastId)
    }
  }
}

// ================ Login ================
export function login(email, password, navigate) {
  return async (dispatch) => {
    const toastId = toast.loading("Loading...")
    dispatch(setLoading(true))

    try {
      const res = await apiConnector("POST", LOGIN_API, { email, password })
      console.log("LOGIN API RESPONSE............", res)

      if (res.status !== 200 || !res.data?.success) {
        throw new Error(res.data?.message || "Login failed")
      }

      toast.success("Login Successful")
      dispatch(setToken(res.data.token))

      const userImage = res.data?.user?.image
        ? res.data.user.image
        : `https://api.dicebear.com/5.x/initials/svg?seed=${res.data.user.firstName} ${res.data.user.lastName}`

      const userPayload = { ...res.data.user, image: userImage }
      dispatch(setUser(userPayload))

      localStorage.setItem("token", JSON.stringify(res.data?.token))
      localStorage.setItem("user", JSON.stringify(userPayload))

      navigate("/dashboard/my-profile")
    } catch (err) {
      console.log("LOGIN API ERROR.......", err)
      toast.error(msgFrom(err, "Invalid email or password"))
    } finally {
      dispatch(setLoading(false))
      toast.dismiss(toastId)
    }
  }
}

// ================ get Password Reset Token ================
export function getPasswordResetToken(email, setEmailSent) {
  return async (dispatch) => {
    const toastId = toast.loading("Loading...")
    dispatch(setLoading(true))

    try {
      const res = await apiConnector("POST", RESETPASSTOKEN_API, { email })
      console.log("RESET PASS TOKEN RESPONSE............", res)

      if (res.status !== 200 || !res.data?.success) {
        throw new Error(res.data?.message || "Failed to send reset email")
      }

      toast.success("Reset Email Sent")
      setEmailSent(true)
    } catch (err) {
      console.log("RESET PASS TOKEN ERROR............", err)
      toast.error(msgFrom(err, "Failed to send reset email"))
    } finally {
      toast.dismiss(toastId)
      dispatch(setLoading(false))
    }
  }
}

// ================ reset Password ================
export function resetPassword(password, confirmPassword, token, navigate) {
  return async (dispatch) => {
    const toastId = toast.loading("Loading...")
    dispatch(setLoading(true))

    try {
      const res = await apiConnector("POST", RESETPASSWORD_API, {
        password,
        confirmPassword,
        token,
      })
      console.log("RESETPASSWORD RESPONSE............", res)

      if (res.status !== 200 || !res.data?.success) {
        throw new Error(res.data?.message || "Failed to reset password")
      }

      toast.success("Password Reset Successfully")
      navigate("/login")
    } catch (err) {
      console.log("RESETPASSWORD ERROR............", err)
      toast.error(msgFrom(err, "Failed to reset password"))
    } finally {
      toast.dismiss(toastId)
      dispatch(setLoading(false))
    }
  }
}

// ================ Logout ================
export function logout(navigate) {
  return (dispatch) => {
    dispatch(setToken(null))
    dispatch(setUser(null))
    dispatch(resetCart())
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    toast.success("Logged Out")
    navigate("/")
  }
}
