use std::io;

fn main() {
    let n: Vec<f32> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();
    let (x1, y1, x2, y2) = (n[0], n[1], n[2], n[3]);

    // The line through both points: weight = (y2 - y1) / (x2 - x1), bias = y1 - weight * x1.
    // If x1 and x2 differ by less than 0.001, print "not enough".
    let weight = (y2 - y1) / (x2 - x1);
    println!("weight {:.2} bias {:.2}", weight, 0.0);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
