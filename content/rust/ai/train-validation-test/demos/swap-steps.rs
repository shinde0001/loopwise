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
    let mut order = vec![0, 1, 2, 3];
    let mut random = Random { seed: 1 };
    println!("start {:?}", order);
    for i in (1..order.len()).rev() {
        let j = random.below(i + 1);
        order.swap(i, j);
        println!("i = {}, j = {}: {:?}", i, j, order);
    }
}
