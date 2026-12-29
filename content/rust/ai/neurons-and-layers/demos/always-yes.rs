fn main() {
    let p = 1.0 / (1.0 + (4.0f64).exp());
    println!("p = {:.3}", p);
    println!("p > 0:    {}", if p > 0.0 { "yes" } else { "no" });
    println!("p > 0.5:  {}", if p > 0.5 { "yes" } else { "no" });
}
