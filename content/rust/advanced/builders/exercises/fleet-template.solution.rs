use std::io;

struct Ferry {
    name: String,
    capacity: u32,
    home: String,
}

struct Template {
    capacity: u32,
    home: String,
}

impl Template {
    fn new() -> Template {
        Template { capacity: 100, home: String::from("North Pier") }
    }

    fn capacity(&mut self, capacity: u32) -> &mut Template {
        self.capacity = capacity;
        self
    }

    fn home(&mut self, home: &str) -> &mut Template {
        self.home = String::from(home);
        self
    }

    fn build(&self, name: &str) -> Result<Ferry, String> {
        if name.is_empty() {
            return Err(String::from("a ferry needs a name"));
        }
        Ok(Ferry { name: String::from(name), capacity: self.capacity, home: self.home.clone() })
    }
}

fn read_template(line: &str) -> Result<Template, String> {
    let mut template = Template::new();
    for part in line.split(',') {
        let pair: Vec<&str> = part.split('=').collect();
        if pair.len() != 2 {
            return Err(format!("unknown setting: {}", part));
        }
        match pair[0] {
            "capacity" => match pair[1].parse::<u32>() {
                Ok(n) if (1..=500).contains(&n) => {
                    template.capacity(n);
                }
                _ => return Err(String::from("capacity must be 1 to 500")),
            },
            "home" => {
                template.home(pair[1]);
            }
            other => return Err(format!("unknown setting: {}", other)),
        }
    }
    Ok(template)
}

fn main() {
    let template = match read_template(&read_line()) {
        Ok(template) => template,
        Err(message) => {
            println!("Refused: {}", message);
            return;
        }
    };
    let count: usize = read_line().parse().unwrap();
    for _ in 0..count {
        match template.build(&read_line()) {
            Ok(ferry) => println!("{}: {} seats at {}", ferry.name, ferry.capacity, ferry.home),
            Err(message) => println!("Refused: {}", message),
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
