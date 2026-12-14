import { artifacts, deployScript } from "../rocketh/deploy.js";

export default deployScript(
  async env => {
    const diceGame = env.get("DiceGame");
    const diceGameAddress = diceGame.address;

    await env.deploy("RiggedRoll", {
      account: env.namedAccounts.deployer,
      artifact: artifacts.RiggedRoll,
      args: [diceGameAddress],
    });

    // Optional: replace "Your Address" with your frontend wallet address and uncomment to transfer ownership:
    // try {
    //   await env.execute(riggedRoll, {
    //     functionName: "transferOwnership",
    //     args: ["Your Address"],
    //     account: env.namedAccounts.deployer,
    //   });
    // } catch (err) {
    //   console.log(err);
    // }
  },
  { tags: ["RiggedRoll"] },
);
