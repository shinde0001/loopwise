use std::io;

fn main() {
    let mut count = 0;
    for line in io::stdin().lines() {
        let line = line.expect("the input should be text");
        count += 1;
        println!("{}: {}", count, line);
    }
    println!("The input ended after {} lines", count);
}
