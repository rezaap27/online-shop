import React, { useEffect, useState } from "react";
import style from "./setData.module.css";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

import {
  changeUsers,
  profileApiStatus,
  updateProfile,
} from "../../redux/features/userProfileSlice";

// iran-regions
import { ProvinceCitySelect } from "iran-regions";
import "iran-regions/styles"; // ← Important: import styles

export default function SetData() {
  const location = useLocation();
  const profile = location.state;
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const status = useSelector(profileApiStatus);

  const [loading, setLoading] = useState(false);
  const [fetchErr, setFetchErr] = useState(false);

  // Initial data
  const initialData = {
    firstName: profile?.details?.firstName || "",
    lastName: profile?.details?.lastName || "",
    address: profile?.details?.address || "",
    postalCode: profile?.details?.postalCode || "",
    phoneNumber: profile?.details?.phoneNumber || "",
    state: profile?.details?.state || "", // province name
    city: profile?.details?.city || "", // city name
  };

  const validationSchema = Yup.object().shape({
    firstName: Yup.string().required("نام خود را وارد کنید"),
    lastName: Yup.string().required("نام خانوادگی خود را وارد کنید"),
    postalCode: Yup.string()
      .required("کد پستی را وارد کنید")
      .matches(/^[0-9]{10}$/, "کد پستی باید ۱۰ رقم باشد"),
    phoneNumber: Yup.string()
      .required("شماره تلفن خود را وارد کنید")
      .matches(/^09[0-9]{9}$/, "شماره تلفن معتبر نیست"),
    state: Yup.string().required("استان خود را انتخاب کنید"),
    city: Yup.string().required("شهر خود را انتخاب کنید"),
    address: Yup.string()
      .required("آدرس خود را وارد کنید")
      .min(10, "آدرس باید حداقل ۱۰ کاراکتر باشد"),
  });

  const { register, handleSubmit, control, watch, formState, setValue } =
    useForm({
      resolver: yupResolver(validationSchema),
      defaultValues: initialData,
    });

  const { errors } = formState;

  const selectedState = watch("state");
  const selectedCity = watch("city");

  const onSubmit = async (data) => {
    const updatedProfile = {
      ...profile,
      details: {
        ...profile?.details,
        ...data,
      },
    };

    try {
      setLoading(true);
      await dispatch(
        changeUsers({ id: profile?.id, updatedData: updatedProfile }),
      ).unwrap();

      dispatch(updateProfile(updatedProfile));
      navigate(-1);
    } catch (error) {
      console.error("Error updating user data:", error);
      setFetchErr(true);
      setTimeout(() => setFetchErr(false), 3000);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(status === "loading");
  }, [status]);

  return (
    <div className={style.setData}>
      {fetchErr && (
        <div className={style.fetchErr}>
          خطایی رخ داده است، لطفا مجددا تلاش کنید
        </div>
      )}

      <form className={style.registerForm} onSubmit={handleSubmit(onSubmit)}>
        {/* First Name */}
        <label htmlFor="firstName" className={style.label}>
          نام
        </label>
        <input
          {...register("firstName")}
          id="firstName"
          className={style.setDataInput}
          type="text"
        />
        <div className={style.err}>{errors.firstName?.message}</div>

        {/* Last Name */}
        <label htmlFor="lastName" className={style.label}>
          نام خانوادگی
        </label>
        <input
          {...register("lastName")}
          id="lastName"
          className={style.setDataInput}
          type="text"
        />
        <div className={style.err}>{errors.lastName?.message}</div>

        {/* Postal Code */}
        <label htmlFor="postalCode" className={style.label}>
          کد پستی
        </label>
        <input
          {...register("postalCode")}
          id="postalCode"
          className={style.setDataInput}
          type="text"
        />
        <div className={style.err}>{errors.postalCode?.message}</div>

        {/* Phone Number */}
        <label htmlFor="phoneNumber" className={style.label}>
          شماره تلفن
        </label>
        <input
          {...register("phoneNumber")}
          id="phoneNumber"
          className={style.setDataInput}
          type="text"
        />
        <div className={style.err}>{errors.phoneNumber?.message}</div>

        {/* Province & City */}
        <label className={style.label}>استان و شهر</label>
        <Controller
          name="location"
          control={control}
          render={({ field: { onChange, value } }) => (
            <div className={style.provinceCityWrapper}>
              <ProvinceCitySelect
                value={value}
                onChange={(newValue) => {
                  setValue("state", newValue?.province || "");
                  setValue("city", newValue?.city || "");
                  onChange(newValue);
                }}
                theme="light"
                size="md"
                direction="rtl"
                variant="outlined"
                /** === Direct Styling Props === */
                provinceInputStyle={{
                  fontFamily: "'Vazirmatn', 'Tahoma', sans-serif",
                  fontSize: "1.1rem",
                  fontWeight: "500",
                  color: "#1f2937",
                  padding: "12px 16px",
                  background : "pink",
                  borderRadius: "8px",
                  width: "100%",
                }}
                cityInputStyle={{
                  fontFamily: "'Vazirmatn', 'Tahoma', sans-serif",
                  fontSize: "1.1rem",
                  fontWeight: "500",
                  color: "#1f2937",
                            background : "pink",
                  padding: "12px 16px",
      
                  borderRadius: "8px",
                  width: "100%",
                }}
                errorStyle={{
                  color: "#ef4444",
                  fontSize: "0.875rem",
                  marginTop: "4px",
                }}
              />
            </div>
          )}
        />
        <div className={style.err}>
          {(errors.state || errors.city)?.message}
        </div>

        {/* Address */}
        <label htmlFor="address" className={style.label}>
          آدرس کامل
        </label>
        <textarea
          {...register("address")}
          id="address"
          className={style.setDataInput}
          rows={4}
        />
        <div className={style.err}>{errors.address?.message}</div>

        <div className={style.buttons}>
          <button disabled={loading} className={style.submitForm} type="submit">
            {loading ? "لطفا منتظر بمانید" : "ثبت تغییرات"}
          </button>

          <button
            type="button"
            className={style.goBack}
            onClick={() => navigate(-1)}
          >
            بازگشت
          </button>
        </div>
      </form>
    </div>
  );
}
