fn main() {
    let x = [1.0_f32, 2.0, 3.0, 4.0];
    let y = [5.0_f32, 8.0, 11.0, 14.0];
    let weight = 0.0;
    let bias = 0.0;
    for i in 0..x.len() {
        let p = weight * x[i] + bias;
        println!("x {:.0}: said {:.1}, right {:.1}, miss {:+.1}", x[i], p, y[i], p - y[i]);
    }
}
