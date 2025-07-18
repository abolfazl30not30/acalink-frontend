import { useMutation } from "@tanstack/react-query";
import { submitContactUs } from "@/api/contact/contactService";

export function useSubmitContact() {
    return useMutation<void, Error, FormData>({
        mutationFn: submitContactUs,
    });
}
