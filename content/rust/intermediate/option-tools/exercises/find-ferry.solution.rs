use std::io;
use std::num::ParseIntError;

struct Ferry {
    name: String,
    free: u32,
}

fn position(fleet: &Vec<Ferry>, name: &str) -> Option<usize> {
    for i in 0..fleet.len() {
        if fleet[i].name == name {
            return Some(i);
        }
    }
    None
}

fn to_text(e: ParseIntError) -> String {
    format!("not a number: {}", e)
}

fn left_after(fleet: &Vec<Ferry>, name: &str, count: &str) -> Result<u32, String> {
    let i = position(fleet, name).ok_or(format!("no ferry {}", name))?;
    let people: u32 = count.parse().map_err(to_text)?;
    if people > fleet[i].free {
        return Err(format!("only {} free on {}", fleet[i].free, name));
    }
    Ok(fleet[i].free - people)
}

fn main() {
    let fleet = vec![Ferry { name: String::from("Swan"), free: 90 }, Ferry { name: String::from("Gull"), free: 2 }];
    loop {
        let line = read_line();
        if line == "end" {
            break;
        }
        let parts: Vec<&str> = line.split(' ').collect();
        match left_after(&fleet, parts[0], parts[1]) {
            Ok(left) => println!("{}: {} left", parts[0], left),
            Err(why) => println!("Error: {}", why),
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
