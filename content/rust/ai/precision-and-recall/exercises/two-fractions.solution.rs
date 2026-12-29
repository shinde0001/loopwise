use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let n: Vec<f64> = line
        .split_whitespace()
        .map(|t| t.parse().unwrap())
        .collect();
    let (right_alarms, false_alarms, missed) = (n[0], n[1], n[2]);
    println!("Precision: {:.2}", right_alarms / (right_alarms + false_alarms));
    println!("Recall: {:.2}", right_alarms / (right_alarms + missed));
}
