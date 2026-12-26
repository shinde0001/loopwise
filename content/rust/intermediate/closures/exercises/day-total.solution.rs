use std::io;

fn main() {
    let mut total = 0;
    let mut sold = 0;
    let mut record = |fare: u32| {
        total += fare;
        sold += 1;
    };
    loop {
        let line = read_line();
        if line == "close" {
            break;
        }
        match line.parse::<u32>() {
            Ok(fare) => record(fare),
            Err(_) => println!("Not a fare: {}", line),
        }
    }
    println!("Sold {} tickets, {} cents", sold, total);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
