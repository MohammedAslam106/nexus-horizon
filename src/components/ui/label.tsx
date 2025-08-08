import { cn } from "@/lib/utility";
import { forwardRef, PropsWithoutRef, SelectHTMLAttributes } from "react";

interface labelProps{
    
}

const Label = forwardRef<HTMLLabelElement,PropsWithoutRef<SelectHTMLAttributes<HTMLLabelElement>>&{htmlFor?:string}>(({className, ...props},ref)=>{
    return (
        <label
            ref={ref}
            className={cn(
                "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
                className
            )}
            {...props}
        />
    )
})


export {Label}