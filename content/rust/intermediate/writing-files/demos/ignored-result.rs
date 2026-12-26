use std::fs::File;
use std::io::Write;

fn main() {
    let mut file = File::create("report.txt").unwrap();
    writeln!(file, "Ash Bay: 9 seats");
    println!("Report written, we hope");
}
