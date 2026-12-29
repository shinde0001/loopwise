use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut values: Vec<f64> = Vec::new();
    for _ in 0..n {
        values.push(read_line().parse().unwrap());
    }

    // Find the mean, then the spread: the square root of the mean of the squared distances.
    println!("{} values", values.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
