interface MatchEmailParams {
  user1Name: string;
  user1Email: string;
  user1Role: string;
  user2Name: string;
  user2Email: string;
  user2Role: string;
}

export function sendMatchEmail(params: MatchEmailParams) {
  console.log("\n========================================");
  console.log("NEW MATCH — Introduction Email");
  console.log("========================================");
  console.log(`${params.user1Name} (${params.user1Role}) <${params.user1Email}>`);
  console.log(`matched with`);
  console.log(`${params.user2Name} (${params.user2Role}) <${params.user2Email}>`);
  console.log("========================================\n");
}
