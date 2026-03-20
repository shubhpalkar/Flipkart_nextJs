import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { checkoutAction } from "../app/checkout/checkout-action";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";


export const PaymentDetails = async (items: any): Promise<void> => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
  });

  const onSubmit = async (data: any) => {
    await checkoutAction(data); // manually call server action
  };

  <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto space-y-4">
    <input type="hidden" name="items" value={JSON.stringify(items)} />

    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Shipping Address</CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        <input
          {...register("name", { required: "Name required" })}
          placeholder="Full Name"
          className="w-full border rounded-md p-2"
        />
        {errors.name && <p className="text-red-500">{errors.name.message as string}</p>}

        <input
          {...register("phone", {
            required: "Phone required",
            pattern: {
              value: /^[6-9]\d{9}$/,
              message: "Invalid phone",
            },
            maxLength: {
              value: 10,
              message: "10 digit phone number only",      }
          })}
          className="w-full border rounded-md p-2"
        />
        {errors.phone && <p className="text-red-500">{errors.phone.message as string}</p>}

        <textarea
          {...register("address", {
            required: "Address required",
          })}

          placeholder="Address"

          className="w-full border rounded-md p-2"
        />

        {errors.address && <p className="text-red-500">{errors.address.message as string}</p>}

        <div className="grid grid-cols-2 gap-2">
          <input
            {...register("city", {
              required: "City required",
            })}

            placeholder="City"

            className="border rounded-md p-2"
          />
          {errors.city && <p className="text-red-500">{errors.city.message as string}</p>}


          <input
            {...register("state", {
              required: "state required",
            })}
            className="border rounded-md p-2"
          />
          {errors.state && <p className="text-red-500">{errors.state.message as string}</p>}

        </div>

        <div className="grid grid-cols-2 gap-2">
          <input
            {...register("pincode", {
              required: "Pincode required",
              pattern: {
                value: /^\d{6}$/,
                message: "6 digit pincode only",
              },
              maxLength: {
                value: 6,
                message: "6 digit pincode only",
              },
            })}
            className="border rounded-md p-2"
          />
          {errors.pincode && <p className="text-red-500">{errors.pincode.message as string}</p>}


          <input
            {...register("country", {
              required: "Country required",
            })}

            defaultValue="India"
            className="border rounded-md p-2"
          />
          {errors.country && <p className="text-red-500">{errors.country.message as string}</p>}

        </div>
      </CardContent>
    </Card>

    <Button type="submit" className="w-full"   disabled={!isValid}>
      Proceed to Payment
    </Button>
  </form>
}
