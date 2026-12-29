fn main() {
    let words = ["the", "river", "bank"];
    let lists = [[0.0_f32, 0.0], [2.0, 0.0], [1.0, 1.0]];
    let mut share = [0.0_f32; 3];
    let mut total = 0.0;

    for i in 0..3 {
        let score = lists[2][0] * lists[i][0] + lists[2][1] * lists[i][1];
        share[i] = score.exp();
        total += share[i];
        println!("{:<5} score {:.1}, e to the score {:.2}", words[i], score, share[i]);
    }

    let mut mix = [0.0_f32; 2];
    for i in 0..3 {
        share[i] /= total;
        mix[0] += share[i] * lists[i][0];
        mix[1] += share[i] * lists[i][1];
        println!("{:<5} share {:.2}", words[i], share[i]);
    }
    println!("bank was (1.00, 1.00) and is now ({:.2}, {:.2})", mix[0], mix[1]);
}
