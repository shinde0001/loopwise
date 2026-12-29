const X: [f32; 4] = [1.0, 2.0, 3.0, 4.0];
const Y: [f32; 4] = [3.0, 5.0, 7.0, 9.0];

fn predict(weight: f32, bias: f32, x: f32) -> f32 {
    weight * x + bias
}

fn show_misses(weight: f32, bias: f32) {
    print!("weight {:.1} bias {:.1} | misses", weight, bias);
    for i in 0..X.len() {
        let miss = predict(weight, bias, X[i]) - Y[i];
        print!(" {:+.1}", miss);
    }
    println!();
}

fn main() {
    show_misses(0.0, 0.0);
    show_misses(1.0, 0.0);
    show_misses(2.0, 0.0);
    show_misses(2.0, 1.0);
}
