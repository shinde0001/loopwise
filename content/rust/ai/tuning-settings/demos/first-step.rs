fn main() {
    let rates = [0.01_f32, 0.1, 0.6];
    for rate in rates {
        let mut weight = 0.0_f32;
        print!("rate {:.2}:", rate);
        for _ in 0..4 {
            let error = weight * 2.0 - 4.0;
            let slope = 2.0 * error * 2.0;
            weight = weight - rate * slope;
            print!(" {:.2}", weight);
        }
        println!();
    }
}
