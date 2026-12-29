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
    let names = ["quiet", "busy", "full"];
    let labels = [0, 0, 0, 1, 1, 1, 2, 2, 2, 2];
    let train_size = 6;
    let validation_size = 2;

    let mut order: Vec<usize> = (0..labels.len()).collect();
    let mut random = Random { seed: 1 };
    for i in (1..order.len()).rev() {
        let j = random.below(i + 1);
        order.swap(i, j);
    }

    for (place, &sailing) in order.iter().enumerate() {
        let part = if place < train_size {
            "train"
        } else if place < train_size + validation_size {
            "validation"
        } else {
            "test"
        };
        println!("{:<10} sailing {}, {}", part, sailing, names[labels[sailing]]);
    }
}
