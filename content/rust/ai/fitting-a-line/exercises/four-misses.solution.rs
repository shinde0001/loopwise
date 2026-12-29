use std::io;

fn main() {
    let numbers: Vec<f32> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();
    let (weight, bias) = (numbers[0], numbers[1]);
    let x = [1.0_f32, 2.0, 3.0, 4.0];
    let y = [3.0_f32, 5.0, 7.0, 9.0];

    for i in 0..x.len() {
        let p = weight * x[i] + bias;
        // The miss is the prediction minus the right answer, printed with a sign.
        println!("{:+.2}", p - y[i]);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
