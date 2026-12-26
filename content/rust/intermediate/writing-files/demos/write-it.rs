use std::fs::{self, File};
use std::io::{self, Write};

fn save_crew(names: &[&str]) -> io::Result<()> {
    let mut file = File::create("crew.txt")?;
    for name in names {
        writeln!(file, "{}", name)?;
    }
    Ok(())
}

fn main() {
    match save_crew(&["Halla", "Pim"]) {
        Ok(()) => print!("{}", fs::read_to_string("crew.txt").unwrap()),
        Err(e) => println!("Not saved: {}", e),
    }
}
