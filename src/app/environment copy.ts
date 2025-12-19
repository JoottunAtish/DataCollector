class environment {
    private secretKey = "RandomString"
    private supabaseUrl = ""
    private supabaseAnonKey = ""


    // Getters Only
    getSecretKey(){
        return this.secretKey;
    }

    getSupabaseUrl(){
        return this.supabaseUrl;
    }
    
    getSupabaseAnonKey(){
        return this.supabaseAnonKey;
    }
}

export const env = new  environment();