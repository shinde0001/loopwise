struct Lcg(u32);

impl Lcg {
    fn next(&mut self) -> u32 {
        self.0 = self.0.wrapping_mul(1103515245).wrapping_add(12345);
        (self.0 >> 16) & 0x7fff
    }
}

fn main() {
    let mut rng = Lcg(1);
    let mut order: Vec<usize> = (0..8).collect();
    for epoch in 1..=3 {
        for i in (1..order.len()).rev() {
            let j = rng.next() as usize % (i + 1);
            order.swap(i, j);
        }
        println!("epoch {}: days in the order {:?}", epoch, order);
    }
}
