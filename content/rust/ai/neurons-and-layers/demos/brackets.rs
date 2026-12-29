fn main() {
    let z: f64 = 2.0;
    let wrong = 1.0 / 1.0 + (-z).exp();
    let right = 1.0 / (1.0 + (-z).exp());
    println!("wrong: {:.3}", wrong);
    println!("right: {:.3}", right);
}
