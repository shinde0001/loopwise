use std::io;

struct Ferry {
    name: String,
    crossings: u32,
}

impl Ferry {
    fn cross(&mut self) {
        self.crossings += 1;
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
    println!("{} made {} crossings", wren.name, wren.crossings);
}
