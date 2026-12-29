const X: [f32; 4] = [1.0, 2.0, 3.0, 4.0];
const Y: [f32; 4] = [3.0, 6.0, 7.0, 9.0];

fn show_misses(name: &str, weight: f32, bias: f32) {
    print!("{}:", name);
    for i in 0..X.len() {
        print!(" {:+.1}", weight * X[i] + bias - Y[i]);
    }
    println!();
}

fn main() {
    show_misses("weight 2.0, bias 1.0", 2.0, 1.0);
    show_misses("weight 1.9, bias 1.5", 1.9, 1.5);
}
