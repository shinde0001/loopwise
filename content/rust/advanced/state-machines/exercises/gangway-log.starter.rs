use std::io;

// The gangway is either raised or lowered. A bool says that, but
// it cannot say anything else. Replace it by an enum.
fn main() {
    let count: usize = read_line().parse().unwrap();
    let mut lowered = false;
    for _ in 0..count {
        let order = read_line();
        if order == "lower" {
            lowered = true;
        } else if order == "raise" {
            lowered = false;
        }
        println!("Gangway {}", if lowered { "lowered" } else { "raised" });
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
