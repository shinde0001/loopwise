// file: main.rs
mod counter;

#[global_allocator]
static COUNTING: counter::Counting = counter::Counting;

fn main() {
    let fares: Vec<u32> = (0..1000).map(|i| (i * 37) % 500).collect();

    let before = counter::asks();
    let big: Vec<u32> = fares.iter().filter(|&&f| f > 100).cloned().collect();
    let halves: Vec<u32> = big.iter().map(|f| f / 2).collect();
    let total_lists: u32 = halves.iter().sum();
    let middle = counter::asks();

    let total_chain: u32 = fares.iter().filter(|&&f| f > 100).map(|f| f / 2).sum();
    let after = counter::asks();

    println!("same answer: {}", total_lists == total_chain);
    println!("three lists: {} asks", middle - before);
    println!("one chain:   {} asks", after - middle);
}

// file: counter.rs
use std::alloc::{GlobalAlloc, Layout, System};
use std::sync::atomic::{AtomicUsize, Ordering};

pub struct Counting;

static ASKS: AtomicUsize = AtomicUsize::new(0);

unsafe impl GlobalAlloc for Counting {
    unsafe fn alloc(&self, layout: Layout) -> *mut u8 {
        ASKS.fetch_add(1, Ordering::Relaxed);
        unsafe { System.alloc(layout) }
    }

    unsafe fn dealloc(&self, ptr: *mut u8, layout: Layout) {
        unsafe { System.dealloc(ptr, layout) }
    }
}

pub fn asks() -> usize {
    ASKS.load(Ordering::Relaxed)
}
