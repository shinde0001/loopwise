use std::error::Error;
use std::io;

// Add up the capacities of the lines, name,capacity. The first line that is wrong
// stops everything. Different errors (your own and the one of parse) share
// one Result with Box<dyn Error>.
fn run(lines: &[String]) -> Result<u32, Box<dyn Error>> {
    let mut total = 0;
    for line in lines {
        let parts: Vec<&str> = line.split(',').collect();
        total += parts[1].parse::<u32>().unwrap();
    }
    Ok(total)
}

fn main() {
    let count: usize = read_line().parse().unwrap();
    let mut lines = Vec::new();
    for _ in 0..count {
        lines.push(read_line());
    }
    match run(&lines) {
        Ok(total) => println!("Total: {}", total),
        Err(error) => println!("Stopped at {}", error),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
