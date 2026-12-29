fn main() {
    let x = [1.0_f32, 2.0, 3.0, 4.0];
    let y = [3.0_f32, 5.0, 7.0, 9.0];
    let weight = 0.0;
    let bias = 7.0;
    for i in 0..x.len() {
        println!("x {:.0}: miss {:+.1}", x[i], weight * x[i] + bias - y[i]);
    }
}
