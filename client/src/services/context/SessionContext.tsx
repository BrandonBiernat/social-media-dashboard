import type { Session } from "@supabase/supabase-js";
import React, { createContext, useContext, useEffect, useState } from "react";
import supabase from "../../config/auth";

const SessionContext = createContext<{
    session: Session | null
}>({
    session: null,
});

export const useSession = () => {
    const context = useContext(SessionContext);
    if(!context) {
        throw new Error('useSession must be used within a SessionProvider');
    }
    return context;
};

export const SessionProvider = ({
    children
} : {
    children: React.ReactNode
}) => {
    const [session, setSession] = useState<Session | null>(null);
    // const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        const authStateListener = supabase.auth.onAuthStateChange(
            async (event, session) => {
                if(event === 'SIGNED_IN') {
                    setSession(session);
                    // setIsLoading(false);
                }
            }
        );

        return () => {
            authStateListener.data.subscription.unsubscribe();
        };
    }, [supabase]);

    return (
        <SessionContext.Provider value={{ session }}>
            {children}
        </SessionContext.Provider>
    );
};