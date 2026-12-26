fn position(names: &Vec<&str>, name: &str) -> Option<usize> {
    for i in 0..names.len() {
        if names[i] == name {
            return Some(i);
        }
    }
    None
}

fn seats(names: &Vec<&str>, seats: &Vec<u32>, name: &str) -> Result<u32, String> {
    let i = position(names, name).ok_or(format!("no ferry {}", name))?;
    Ok(seats[i])
}

fn main() {
    let names = vec!["Swan", "Gull"];
    let counts = vec![120, 40];
    println!("{:?}", seats(&names, &counts, "Gull"));
    println!("{:?}", seats(&names, &counts, "Kestrel"));
}
