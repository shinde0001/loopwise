const INPUTS: usize = 25;
const TICKETS: usize = 60;
const TRAIN_SIZE: usize = 40;
const SHAPES: [&str; 3] = [".###.#...##...##...#.###.", "..#...##....#....#...###.", "#####....#...#...#....#.."];
const DIGITS: [u32; 3] = [0, 1, 7];

struct Random {
    seed: u32,
}

impl Random {
    fn below(&mut self, n: usize) -> usize {
        self.seed = self.seed.wrapping_mul(1103515245).wrapping_add(12345);
        ((self.seed >> 16) & 0x7fff) as usize % n
    }
}

#[derive(Clone)]
struct Scan {
    tray: i32,
    label: u32,
    x: [i32; INPUTS],
}

// The nearest training scan. Each step of tray number counts like 10 pixels.
fn predict(all: &[Scan], wanted: &Scan, use_tray: bool) -> u32 {
    let mut smallest = 1000;
    let mut answer = 0;
    for scan in &all[..TRAIN_SIZE] {
        let mut difference = (0..INPUTS).filter(|&i| scan.x[i] != wanted.x[i]).count() as i32;
        if use_tray {
            difference += 10 * (scan.tray - wanted.tray).abs();
        }
        if difference < smallest {
            smallest = difference;
            answer = scan.label;
        }
    }
    answer
}

fn main() {
    let mut random = Random { seed: 1 };
    let mut all = Vec::new();
    for t in 0..TICKETS {
        let shape = SHAPES[t % 3].as_bytes();
        let mut x = [0; INPUTS];
        for i in 0..INPUTS {
            let ink = (shape[i] == b'#') as i32;
            x[i] = if random.below(100) < 30 { 1 - ink } else { ink };
        }
        // The ticket office sorts the tickets by digit into trays 1, 2 and 3.
        all.push(Scan { tray: (t % 3) as i32 + 1, label: DIGITS[t % 3], x });
    }

    let (mut pixels, mut with_tray, mut in_use) = (0, 0, 0);
    for scan in &all[TRAIN_SIZE..] {
        pixels += (predict(&all, scan, false) == scan.label) as i32;
        with_tray += (predict(&all, scan, true) == scan.label) as i32;
        let mut fresh = scan.clone();
        fresh.tray = 0; // a new ticket is not in a tray yet
        in_use += (predict(&all, &fresh, true) == scan.label) as i32;
    }
    println!("test, pixels only:          {} of 20 right", pixels);
    println!("test, with the tray number: {} of 20 right", with_tray);
    println!("in use, not in a tray yet:  {} of 20 right", in_use);
}
