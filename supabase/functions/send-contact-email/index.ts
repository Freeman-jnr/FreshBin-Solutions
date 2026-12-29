import { serve } from "https://deno.land/std/http/server.ts";

// 1. Define CORS headers for all responses
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const BUSINESS_EMAIL = Deno.env.get("BUSINESS_EMAIL");

serve(async (req) => {
  // 2. Handle the CORS Preflight (OPTIONS) request
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  // Only allow POST for the actual data submission
  if (req.method !== "POST") {
    return new Response("Method not allowed", { 
      status: 405,
      headers: corsHeaders 
    });
  }

  try {
    const data = await req.json();

    const {
      first_name,
      last_name,
      email,
      phone,
      service_type,
      number_of_bins,
      additional_info
    } = data;

    // Send notification to business
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "FreshBin Solution <onboarding@resend.dev>",
        to: [BUSINESS_EMAIL],
        subject: "New Bin Cleaning Request",
        html: `
          <h2>New Customer Request</h2>
          <p><strong>Name:</strong> ${first_name} ${last_name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Service:</strong> ${service_type}</p>
          <p><strong>Bins:</strong> ${number_of_bins}</p>
          <p><strong>Message:</strong><br>${additional_info || 'N/A'}</p>
        `
      }),
    });

    // Auto-reply to customer
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "FreshBin Solution <onboarding@resend.dev>",
        to: [email],
        subject: "We Received Your Request ✅",
        html: `
          <p>Hi ${first_name},</p>
          <p>Thank you for contacting <strong>FreshBin Solution NB</strong>.</p>
          <p>We’ve received your request and will get back to you shortly.</p>
          <p><strong>Service:</strong> ${service_type}</p>
          <p><strong>Bins:</strong> ${number_of_bins}</p>
          <br>
          <p>Regards,<br>FreshBin Solution NB</p>
        `
      }),
    });

    // 3. Return success response with CORS headers
    return new Response(
      JSON.stringify({ success: true }),
      { 
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" } 
      }
    );

  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" } 
      }
    );
  }
});


https://docs.google.com/forms/d/e/1FAIpQLSe7Vc6RRAHZ5KJTxCYu44lUC9m7U-D0VFJxxR8SSM-4frC5xA/viewform?usp=pp_url&

entry.95744696=First

&entry.1907259739=Last

&entry.1215468994=Mail

&entry.1344770491=Phone
&entry.937845172=One+Time+Cleaning
&entry.1853980221=Bins
&entry.1075253055=Thank