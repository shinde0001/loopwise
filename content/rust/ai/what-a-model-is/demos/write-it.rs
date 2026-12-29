fn main() {
    let x = [1.0_f32, 2.0, 3.0, 4.0];
    let y = [3.0_f32, 5.0, 7.0, 9.0];
    let weight = 1.5;
    let bias = 1.0;
    for i in 0..x.len() {
        let p = weight * x[i] + bias;
        println!("x {:.1}: predicted {:.1}, right answer {:.1}", x[i], p, y[i]);
    }
}
