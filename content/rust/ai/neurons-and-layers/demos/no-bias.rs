fn main() {
    let x = [0.0, 0.0];
    for w in [-5.0, 1.0, 100.0] {
        let z: f64 = w * x[0] + w * x[1];
        let p = 1.0 / (1.0 + (-z).exp());
        println!("weights {:6.1}: p = {:.2}", w, p);
    }
}
