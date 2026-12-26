use std::io;

fn number(text: &str) -> Result<u32, String> {
    let parsed: Result<u32, _> = text.parse();
    match parsed {
        Ok(n) => Ok(n),
        Err(_) => Err(format!("'{}' is not a number", text)),
    }
}

fn share(total: u32, people: u32) -> Result<(u32, u32), String> {
    if people == 0 {
        return Err(String::from("a group needs at least one person"));
    }
    Ok((total / people, total % people))
}

fn split(line: &str) -> Result<(u32, u32), String> {
    let parts: Vec<&str> = line.split(' ').collect();
    if parts.len() != 2 {
        return Err(String::from("write it as total people"));
    }
    let total = number(parts[0])?;
    let people = number(parts[1])?;
    share(total, people)
}

fn main() {
    loop {
        let line = read_line();
        if line == "end" {
            break;
        }
        match split(&line) {
            Ok((each, rest)) => println!("Each pays {}, {} cents left over", each, rest),
            Err(why) => println!("Error: {}", why),
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
