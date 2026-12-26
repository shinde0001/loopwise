fn busiest(lines: &[&str]) -> String {
    let mut best = String::from("none");
    let mut most = 0;
    for line in lines {
        let parts: Vec<&str> = line.split(',').collect();
        if parts.len() != 2 {
            continue;
        }
        if let Ok(n) = parts[1].parse::<u32>() {
            if n > most {
                most = n;
                best = String::from(parts[0]);
            }
        }
    }
    format!("{} ({})", best, most)
}

fn main() {
    assert_eq!(busiest(&["Heron,120", "Swan,200", "Wren,80"]), "Swan (200)");
    assert_eq!(busiest(&[]), "none (0)");
    assert_eq!(busiest(&["Heron,x", "Swan"]), "none (0)");
    println!("busiest: three checks passed");
}
