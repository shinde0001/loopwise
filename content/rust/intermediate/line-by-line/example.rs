use std::io;

fn main() {
    let mut total = 0;
    for (i, line) in io::stdin().lines().enumerate() {
        let line = line.expect("the input should be text");
        if line.trim().is_empty() {
            continue;
        }
        let seats: Result<u32, _> = line.trim().parse();
        match seats {
            Ok(n) => total += n,
            Err(_) => println!("line {}: not a number: {}", i + 1, line),
        }
    }
    println!("Total: {} seats", total);
}
