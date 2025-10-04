package com.example.ems.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;
import java.lang.annotation.*;

@Documented
@Constraint(validatedBy = NoNumbersValidator.class)
@Target({ ElementType.FIELD })
@Retention(RetentionPolicy.RUNTIME)
public @interface NoNumbers {
    String message() default "Must not contain numbers";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}
