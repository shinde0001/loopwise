use std::fmt;

enum PortError {
    Unknown(String),
    Closed(String),
}

impl fmt::Display for PortError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            PortError::Unknown(name) => write!(f, "no port called {}", name),
            PortError::Closed(name) => write!(f, "{} is closed today", name),
        }
    }
}

fn open_port(name: &str) -> Result<String, PortError> {
    match name {
        "Ash Bay" | "Reed Point" => Ok(format!("{} is open", name)),
        "Old Mill" => Err(PortError::Closed(String::from(name))),
        _ => Err(PortError::Unknown(String::from(name))),
    }
}

fn main() {
    for name in ["Ash Bay", "Old Mill", "Atlantis"] {
        match open_port(name) {
            Ok(text) => println!("{}", text),
            Err(error) => println!("Refused: {}", error),
        }
    }
}
