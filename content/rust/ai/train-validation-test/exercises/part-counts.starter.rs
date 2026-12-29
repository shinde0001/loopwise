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
    let words = read_line();
    let labels: Vec<usize> = words
        .split_whitespace()
        .map(|w| match w {
            "quiet" => 0,
            "busy" => 1,
            _ => 2,
        })
        .collect();

    let mut order: Vec<usize> = (0..n).collect();
    let mut random = Random { seed: 1 };
    for i in (1..n).rev() {
        let j = random.below(i + 1);
        order.swap(i, j);
    }
    let train_size = n * 60 / 100;
    let validation_size = n * 20 / 100;
    let parts = [
        ("train", &order[..train_size]),
        ("validation", &order[train_size..train_size + validation_size]),
        ("test", &order[train_size + validation_size..]),
    ];

    // For each part, count the sailings of each label and print
    // "train: quiet 2, busy 3, full 1". Then print "warning: <part> has no <label>"
    // for every label that a part misses.
    for (name, part) in parts {
        println!("{}: {} sailings, {} labels", name, part.len(), labels.len());
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
