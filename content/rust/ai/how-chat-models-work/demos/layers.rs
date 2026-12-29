const TOKENS: usize = 3;

fn layer(now: &mut [[f32; 2]; TOKENS]) {
    let mut after = [[0.0_f32; 2]; TOKENS];
    for t in 0..TOKENS {
        let mut share = [0.0_f32; TOKENS];
        let mut total = 0.0;
        for i in 0..=t {
            share[i] = (now[t][0] * now[i][0] + now[t][1] * now[i][1]).exp();
            total += share[i];
        }
        for i in 0..=t {
            after[t][0] += share[i] / total * now[i][0];
            after[t][1] += share[i] / total * now[i][1];
        }
    }
    *now = after;
}

fn main() {
    let words = ["river", "bank", "there"];
    let mut now = [[2.0_f32, 0.0], [1.0, 1.0], [0.0, 0.5]];
    for l in 0..=3 {
        print!("after layer {}:", l);
        for t in 0..TOKENS {
            print!("  {} ({:.2}, {:.2})", words[t], now[t][0], now[t][1]);
        }
        println!();
        layer(&mut now);
    }
}
