use std::io;

struct Ferry {
    name: String,
    crossings: u32,
}

impl Ferry {
    fn cross(&mut self) {
        self.crossings += 1;
    }

    fn retire(self) -> String {
        if self.crossings == 1 {
            format!("{} retired after 1 crossing", self.name)
        } else {
            format!("{} retired after {} crossings", self.name, self.crossings)
        }
    }
}

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let trips: u32 = line.trim().parse().unwrap();
    let mut wren = Ferry { name: String::from("Wren"), crossings: 0 };
    for _ in 0..trips {
        wren.cross();
    }
    let note = wren.retire();
    println!("{}", note);
}
