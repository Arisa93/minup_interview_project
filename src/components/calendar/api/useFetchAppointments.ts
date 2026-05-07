import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import {QUERY_KEYS} from "./queryKeys.ts";
import {fetchAppointments} from "../../../mock/mockApi.ts";
import {useEffect} from "react";

export const useFetchAppointments = () => {
    const query = useQuery({
        queryKey: QUERY_KEYS.CALENDAR.APPOINTMENTS,
        queryFn: fetchAppointments,
    });

    useEffect(() => {
        if (query.isError) {
            toast("Something went wrong, please try again later!", { type: "error" });
        }
    }, [query.isError]);

    return {
        ...query,
        appointments: query.data ?? [],
    };
}