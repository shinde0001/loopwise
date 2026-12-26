use std::fs::{self, File};
use std::io::{self, Write};

fn write_report(name: &str, ports: &[(&str, u32)]) -> io::Result<()> {
    let mut file = File::create(name)?;
    writeln!(file, "Report of the day")?;
    for (port, seats) in ports {
        writeln!(file, "{}: {} seats", port, seats)?;
    }
    Ok(())
}

fn main() {
    let ports = [("Ash Bay", 9), ("Old Mill", 8)];
    match write_report("report.txt", &ports) {
        Ok(()) => print!("{}", fs::read_to_string("report.txt").unwrap()),
        Err(e) => println!("Could not write the report: {}", e),
    }
}
