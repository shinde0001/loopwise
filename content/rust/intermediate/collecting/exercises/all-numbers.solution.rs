use std::io;

fn main() {
    let line = read_line();
    let trips: Result<Vec<u32>, _> = line.split_whitespace().map(|w| w.parse::<u32>()).collect();
    match trips {
        Ok(trips) => {
            let total: u32 = trips.iter().sum();
            println!("{} trips, {} passengers", trips.len(), total);
        }
        Err(_) => println!("Not all numbers"),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
