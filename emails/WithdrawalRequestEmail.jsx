// Admin notification email for interviewer withdrawal requests.
// Rendered to an HTML string via `@react-email/render` in actions/dashboard.js
// and delivered with Resend. Uses inline styles for email-client compatibility.

const money = (n) =>
  `$${Number(n ?? 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export function WithdrawalRequestEmail({
  interviewerName = "Unknown",
  interviewerEmail = "",
  credits = 0,
  platformFee = 0,
  netAmount = 0,
  paymentMethod = "",
  paymentDetail = "",
  reviewUrl = "#",
}) {
  const rows = [
    { label: "Interviewer", value: interviewerName },
    { label: "Email", value: interviewerEmail },
    { label: "Credits", value: `${credits}` },
    { label: "Platform fee", value: money(platformFee) },
    { label: "Net payout", value: money(netAmount), highlight: true },
    { label: "Payment method", value: paymentMethod },
    { label: "Payment detail", value: paymentDetail },
  ];

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Withdrawal Request</title>
      </head>
      <body
        style={{
          margin: 0,
          padding: 0,
          backgroundColor: "#0a0a0b",
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
        }}
      >
        <table
          role="presentation"
          width="100%"
          cellPadding={0}
          cellSpacing={0}
          style={{ backgroundColor: "#0a0a0b", padding: "32px 0" }}
        >
          <tbody>
            <tr>
              <td align="center">
                <table
                  role="presentation"
                  width={560}
                  cellPadding={0}
                  cellSpacing={0}
                  style={{
                    width: "560px",
                    maxWidth: "100%",
                    backgroundColor: "#141417",
                    borderRadius: "16px",
                    border: "1px solid rgba(255,255,255,0.08)",
                    overflow: "hidden",
                  }}
                >
                  <tbody>
                    {/* Header */}
                    <tr>
                      <td style={{ padding: "28px 32px 8px 32px" }}>
                        <p
                          style={{
                            margin: 0,
                            color: "#fbbf24",
                            fontSize: "12px",
                            fontWeight: 600,
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                          }}
                        >
                          Prept · Admin
                        </p>
                        <h1
                          style={{
                            margin: "8px 0 0 0",
                            color: "#f5f5f4",
                            fontSize: "20px",
                            fontWeight: 600,
                          }}
                        >
                          New withdrawal request
                        </h1>
                        <p
                          style={{
                            margin: "6px 0 0 0",
                            color: "#78716c",
                            fontSize: "13px",
                            lineHeight: "1.5",
                          }}
                        >
                          {interviewerName} requested a payout of {credits}{" "}
                          credits.
                        </p>
                      </td>
                    </tr>

                    {/* Details table */}
                    <tr>
                      <td style={{ padding: "16px 32px 8px 32px" }}>
                        <table
                          role="presentation"
                          width="100%"
                          cellPadding={0}
                          cellSpacing={0}
                        >
                          <tbody>
                            {rows.map((row) => (
                              <tr key={row.label}>
                                <td
                                  style={{
                                    padding: "10px 0",
                                    borderBottom:
                                      "1px solid rgba(255,255,255,0.05)",
                                    color: "#78716c",
                                    fontSize: "13px",
                                    verticalAlign: "top",
                                    width: "40%",
                                  }}
                                >
                                  {row.label}
                                </td>
                                <td
                                  style={{
                                    padding: "10px 0",
                                    borderBottom:
                                      "1px solid rgba(255,255,255,0.05)",
                                    color: row.highlight ? "#fbbf24" : "#e7e5e4",
                                    fontSize: "13px",
                                    fontWeight: row.highlight ? 600 : 400,
                                    textAlign: "right",
                                    wordBreak: "break-word",
                                  }}
                                >
                                  {row.value}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </td>
                    </tr>

                    {/* CTA */}
                    <tr>
                      <td style={{ padding: "20px 32px 32px 32px" }}>
                        <a
                          href={reviewUrl}
                          style={{
                            display: "inline-block",
                            backgroundColor: "#fbbf24",
                            color: "#0a0a0b",
                            fontSize: "14px",
                            fontWeight: 600,
                            textDecoration: "none",
                            padding: "12px 24px",
                            borderRadius: "10px",
                          }}
                        >
                          Review request
                        </a>
                      </td>
                    </tr>
                  </tbody>
                </table>

                <p
                  style={{
                    margin: "20px 0 0 0",
                    color: "#57534e",
                    fontSize: "11px",
                  }}
                >
                  Sent automatically by Prept when an interviewer requests a
                  withdrawal.
                </p>
              </td>
            </tr>
          </tbody>
        </table>
      </body>
    </html>
  );
}

export default WithdrawalRequestEmail;
