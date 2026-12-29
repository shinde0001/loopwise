use std::io;

fn main() {
    let y: Vec<f32> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();
    let x = [1.0_f32, 2.0, 3.0, 4.0];

    let mut best = (0.0_f32, 0.0_f32, f32::MAX);
    for w in 0..=10 {
        for b in 0..=10 {
            let weight = w as f32 * 0.5;
            let bias = b as f32 * 0.5;
            let mut sum = 0.0;
            for i in 0..x.len() {
                let miss = weight * x[i] + bias - y[i];
                sum += miss * miss;
            }
            let loss = sum / 4.0;
            if loss < best.2 {
                best = (weight, bias, loss);
            }
        }
    }
    println!("weight {:.1} bias {:.1} loss {:.3}", best.0, best.1, best.2);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
