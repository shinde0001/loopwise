use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let n: usize = line.trim().parse().unwrap();
    let mut numbers: Vec<u64> = vec![0, 1];
    for i in 2..=n {
        let next = numbers[i - 1] + numbers[i - 2];
        numbers.push(next);
    }
    println!("Number {} is {}", n, numbers[n]);
}
