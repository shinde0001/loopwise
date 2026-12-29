use std::io;

struct Random {
    seed: u32,
}

impl Random {
    fn below(&mut self, n: usize) -> usize {
        self.seed = self.seed.wrapping_mul(1103515245).wrapping_add(12345);
        ((self.seed >> 16) & 0x7fff) as usize % n
    }
}

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut order: Vec<usize> = (0..n).collect();
    let mut random = Random { seed: 1 };

    for i in (1..n).rev() {
        let j = random.below(i + 1);
        order.swap(i, j);
    }

    let train_size = n * 60 / 100;
    let validation_size = n * 20 / 100;
    print_part("train", &order[..train_size]);
    print_part("validation", &order[train_size..train_size + validation_size]);
    print_part("test", &order[train_size + validation_size..]);
}

fn print_part(name: &str, numbers: &[usize]) {
    print!("{}:", name);
    for number in numbers {
        print!(" {}", number);
    }
    println!();
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
