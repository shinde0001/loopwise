use std::io;

fn main() {
    let ports: usize = read_line().parse().unwrap();
    let mut total = 0;
    for number in 1..=ports {
        let line = read_line();
        let sum: u32 = line.split_whitespace().map(|word| word.parse::<u32>().unwrap()).sum();
        println!("Port {}: {}", number, sum);
        total += sum;
    }
    println!("Total: {}", total);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
