import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthSuccess() {
    const navigate = useNavigate();
    const ran = useRef(false);

    useEffect(() => {
        if (ran.current) return;
        ran.current = true;

        const params = new URLSearchParams(window.location.search);
        const token = params.get("token");

        if (!token) {
            navigate("/", { replace: true });
            return;
        }

        localStorage.setItem("jwt", token);
        navigate("/dashboard", { replace: true });
    }, [navigate]);

    return null;
}
