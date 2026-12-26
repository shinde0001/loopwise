fn advice(wind: u32, late: Option<u32>) -> String {
    if wind >= 40 {
        String::from("stay in port")
    } else {
        if let Some(m) = late {
            if m > 30 {
                format!("call the next port, {} minutes late", m)
            } else if wind >= 25 {
                format!("sail slowly, wind {}", wind)
            } else {
                String::from("sail")
            }
        } else if wind >= 25 {
            format!("sail slowly, wind {}", wind)
        } else {
            String::from("sail")
        }
    }
}

fn main() {
    println!("{}", advice(30, Some(5)));
}
