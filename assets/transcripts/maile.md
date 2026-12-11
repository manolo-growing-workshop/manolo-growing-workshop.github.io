**Sylvain Chevallier**
*00:00*
We'll start this afternoon session with the work of Kaitlin Maile on the retrieval-centric deep learning. So Yes. Please welcome her.

**Kaitlin Maile**
*00:14*
Thank you. So as introduced, my name is Kaitlin. Today I'll be talking about Some stuff that I and many others have been working on very recently.

*00:25*
All the work is done pretty much this year on retrieval-centric deep learning So just a few of our collaborators, myself and then everybody pictured or listed here. Most of the people pictured here are the ones that started this project earlier this year and now have a NeurIPS main conference paper and that main paper has all of the kind of theory behind what I'm going to be talking about. And then I hopped on this project immediately after that submission, so it didn't make it on the author's list but I've been working more in the like experimental language modeling part.

*01:04*
So all of the experiments and stuff will be unpublished work of my own that I'll talk about after all the theory. So, I don't think I need to explain weight matrices too much to the people in this room, but Very briefly, the vast majority of neural networks that we see today are basically just very complex cascades of weight matrices organized into layers. of course with non-linearities and other functions in between them.

*01:38*
But the sizes of these weight matrices control quite a bit about the eventual performance, capacities, et cetera, of that network. And if we zoom into how we eventually arrive at a trained weight matrix, basically if you go step by step, that final weight matrix you have was just the previous weight matrix minus the last gradient step. And you can continue decomposing that all the way back into the initialization for that weight matrix.

*02:12*
Minus plus the sum of all of the updates ever done on that weight matrix So then when we're actually using that optimized weight matrix during inference, we can use that same decomposition to show that the what actually comes out of that layer during inference is actually basically a retrieval using the incoming activation into that matrix through the entire training history. And so we can visualize this duality by seeing a weight matrix not as just a matrix, but actually as a summation of the entire training history, all of the inputs ever seen into that layer. basically using as are using those as keys.

*03:09*
We're querying it with the current input activation to that layer and all the values are basically the gradient updates that we've ever made to that layer And of course, we might we're probably not just doing basic gradient descent. So if we've been using learning rate scheduling rate decay momentum, these will also modul modulate what this database of keys and values look like. And then you can expand this even further into the different optimizers you're using, etc. So that's the core idea of all of the work that I'll be kind of building on top of is that our weight matrices contain a lot of valuable information about the training history built into them with this dual view The historical database that this weight matrix represents, of course, is growing linearly with time.

*04:09*
So the way that we represent it today would just the matrix of values is a huge compression of what that training was because we're just retrieving all of the training samples linearly across the history So this duality was already discussed in one of the works of collaborators from a year ago, a few years ago And so when we look at this duality, we can ask, what if we use a more powerful kernel than just linear attention across the history? And can we use more powerful kernel? So before we get into the question, just a quick synopsis and visualization of what I've been talking about.

*04:59*
Here is how most people think about and utilize their the linear layers in their network. Whereas we want to look at this new view where a weight matrix is doing this attention across the database that's been created across training. So getting back to this kernel and seeing if we can do something better than just linear attention.

*05:25*
So one basic straightforward Choice could be the RBF kernel. So we're going to take the current activation going into that layer as the query and checking all of the keys that have ever been saved using the RBF kernel. to decide which ones are the most similar and using those as how we're going to retrieve the values to summate And if we actually use this learning algorithm, does it actually make sense?

*06:00*
Are we actually performing gradient descent? Sorry. Are we actually performing gradient descent if we use these the keys and values that we've been storing over time?

*06:13*
Are we actually descending on a loss? And turns out yes, for any positive definite kernel, including RBFs. then using this learning rule of appending on the keys and values as defined will actually yield functional grade gradient descent in in the space defined by that kernel.

*06:40*
So there's a lot more technical, theoretical details in the work that I've Cited so far, that's also in the main conference here at NeurIPS, although they're presenting down in Sydney instead of here up here in Paris But definitely check out that work if you're more interested in the theoretical background about anything that I've talked about. So now I'll move on to more of the experimental results and moving into language modeling. So first I'm going to present the data set and problem that we're going to be analyzing results over.

*07:17*
So this is our data set, the biographies data set. So it was originally from the Physics of LM works by Allen-Zhu and Li, and then further analyzed in the Zucchet et al. paper that specifically looked at how transformers deal with this data set So this dataset we create a synthetic population of n individuals and each of those individuals have six different attributes fixed from fixed pools of tokens that are recombined into natural English biographies, including birth date, birthplace, etc. The birth templates per attribute are held out per individual.

*07:58*
So the metrics that we evaluate on measure recall under unseen phrasing that that model never saw during training. So the examples at the bottom are just two samples using the same person, but showing that we can recombine the sentences in different order, we have different templates per sentence, etc. The two metrics that all of the next plots are gonna be over are the attribute loss and attribute accuracy. So it's the standard definitions of loss and accuracy that you're used to, but they're only defined over the tokens.

*08:34*
associated with each of the attributes. So we're only going to measure the loss on these blue tokens as well as the accuracy. And for accuracy, you need to get every token within that specific attribute correct in order to be considered correct.

*08:54*
And so from the Zucchet et al. paper, who where they analyze how transformers perform on this dataset. There's some pretty interesting different phases of learning that happen.

*09:11*
So in the first phase when we've only seen each person in the population about up to one or two times. We're basically just learning statistics over each attribute. So it's basically learning that a date format should be month, then day, and then year, for example.

*09:29*
Or that learning the tokens for Paris belong in the birthplace But then there's the second phase where it plateaus actually, where between two and eight times of seeing a person It still cannot figure out exactly which person might have been born in Paris. So it it's only just randomly guessing among all of the cities where a certain person was born or what their birth date was, for example. And then only after seeing them eight or so times is where we can, is where we actually start to make any gains in accuracy on the attributes.

*10:14*
And the different lines here basically show that In the architecture shown on the far right that we're using as our test bed, with a standard just GeGLU dense architecture you can only scale up that like middle layer so much and then eventually you're gonna saturate performance where you can't learn any faster or any better And then switching to a MOE mixture of experts architecture in this super wide regime, you can only do slightly better, but all these models are still by affected by this rather long plateauing phase. And then we can also look at these models in a continual learning fashion. So this is just a very simple setup where We're going to continue learning on the same model, but now we're going to train them on a new population of people.

*11:15*
So after that initial learning phase, we'll take that exact same model and now train them on the new people and we're going to continue tracking the attribute error rates across both the initial population and the new population. And we find with the standard transformers that there's a still just a pure trade-off as we're learning on the new people we're going to keep forgetting the old people more and more And so before I present the results of our layers applied into this context, I also want to introduce one more layer that didn't make into our previous layer. But some of the theoreticians on our team also came up with this layer.

*12:04*
We call it the Cosine-Bochner layer. We essentially show that theoretically you can actually approximate the output of a RBF retrieval centric layer. By having what essentially looks like a standard FFN within a transformer, but then using a cosine activation instead of any of the more standard activations.

*12:26*
And then that the initial layer of that FFN. Theoretically it should be fixed to generate random features. In practice, we find that training these weights actually gives slightly better performance in terms of sample efficiency.

*12:41*
But still has the same idea overall. And so these are what our architectures look like. So this one is what you guys already saw, a very standard transformer block where here is the ffn and we have we're using GeGLU as the activation hence why there's a w up and a W gate.

*13:04*
And then we're gonna compare that to having either the cosine Bochner layer or the growing RBF layer where we're going to rip out what was the FFN in that middle transformer block and replace it with one of the respective retrieval centric layers. And so these are the same plots as you saw before. As I already said, the the dense GeGLU transformers saturate as we try to expand that middle layer to try to increase increase the knowledge capacity and the MOE can only do slightly better.

*13:47*
Here if we have that that center block be replaced by the RBF layer, we actually almost completely avoid this plateau period and learn much faster. Only needing to see each person just a few times before we can get almost perfect accuracy. And then now adding the cosine Bochner.

*14:11*
layer scales quite a bit better than the dense layers, but then we still need to scale up to the same size. essentially as the RBF layer to get almost the same speed as the RBF layer layers. In terms of continual learning, most of the models here are quite affected especially if by that initial jump that we see whenever we start with the distribution shift.

*14:47*
So whether we keep the rest of the backbone frozen, which would be an an explicit continual learning case where we know that there is a distribution shift and we want to protect against it. So we're going to freeze the entire network except for that one extra wide layer that we're trying to train versus in the case where we're going to fine-tune the entire network, more of an implicit fine-tuning case where we might not necessarily know that the distribution shift is happening. The cosine Bochner layer overall is the most adept at being able to adapt to the new people while still minimizing the error rate on the original population But the RBF layer has some very interesting properties where after the initial jump, then there's essentially no forgetting or improvement happening on the old people and then in the backbone train case is actually improving on the previous population as it's improving on the new population We theorize there's something going on with basically the frozen keys that were learned are drifting compared to the representations that are coming in.

*16:10*
Now as the distribution, input distribution is shifting, but there's still a lot more kind of mechanistic work to be done to figure out kind of exactly what's happening and how we can try to mitigate it. And so so far, one detail that I've kind of glossed over, I don't know if you guys have seen How crazy some of these parameter sizes are getting. Maybe I think this one shows it a bit better.

*16:39*
So these dense networks, they're like really tiny transformers in the standard widths. Like a hundred thousand parameters when we scale up all the way to the RBF like appending all of the keys because the way the RBF layer is designed, these retrieval-centric layers are designed. We have to append a new slot for every Every token in the sequence length for every sample we ever see, that's a lot.

*17:10*
So we end up with 14 billion parameter transformers doing tiny language tasks. So especially interesting to the people in this room, we want to come up with a much more selective growth, something that grows much more sublinearly. because we probably don't need so much computation to do such simple tasks and we would like to scale up to much more interesting tasks that today are already pushing the bounds of how much compute we have.

*17:40*
So we have some very preliminary work and how can we limit the growth that we're doing and or improve the speed of reading andor writing into such a layer. So this is a plot from the paper that I linked that was also very early. Exploration into how we could do such selective growth.

*18:01*
This was a very simple thresholding rate rule where we're only going to append a new key value pair if the key is sufficiently far from any other key that already exists in the database. So sweeping the value of this threshold, we see that we can get kind of as we would expect curve where if we only allow very few keys to be appended in we're getting mediocre test accuracy if we allow all the keys to be appended we're getting the best accuracy and then we have an elbow effect where we can kind of sweep across it to get kind of the desired performance versus efficiency trade-off. Now if we want to apply selective growth onto the language modeling case, now we have quite a few different architectural pieces to that we need to be aware of as we're designing the selective growth.

*19:05*
So because we have the pre and post-norm over the layer, then we need to be a little more smart if we're doing any sort of kind of gating or sublinear growth. So kind of the best thing that we tried out was a gradient norm gate. So basically for the value of the new key value pair that we want to append we're only going to append the ones that have gradient norm above a threshold of value and also We use an adaptive threshold to hold any sort of target write writing rate that we want.

*19:48*
And then that way we can also schedule the writing rate. For example, if we want Kind of similar to scheduling a learning rate. We probably don't want to write as much in the very first 500 or thousand steps of a network.

*20:03*
as the representations are changing a lot. And we probably want to write the most in that like kind of early to mid-stage and then do a decay schedule from there. The second thing that we explored and found worked well with this screening is online merging.

*20:22*
So whenever we have a candidate to add to our database, we're also going to check the database and see if the key is sufficiently close to any existing key. And if it is, we're going to merge it in. By basically nudging the existing key and value close or closer to the new key and value that we want to add.

*20:45*
So it's kind of like a running mean of the key and value and then if it's not sufficiently close to any in the database then we all simply append it So using these two together, we can get network sizes that are at least A little bit smaller, we're still not getting nearly as small and efficient as a standard transformer. But at least here we can see that for trying to scale the the RBF methods that we can still get pretty good performance both in like how quickly we can get almost perfect accuracy as well as the analytic flops in order to reach it There's quite a few other efficiency methods that we've either have tried or actively exploring, and then I tried to color code them on how well it's going. We have not had really any success in being able to prune from our key-value databases without detrimental effects to ongoing performance of the layer.

*21:59*
We've also looked into kind of hybridizing these layers. Can we do gradient descent on the existing keys and values and or do some sort of updates to them to try to reduce the amount of key query drift that exists in the network. As I mentioned, we can also do scheduling with the growth thresholds and then something that Sally didn't have results quite ready for yet but is working really well to in improve the reading efficiency is using a clustering-based approach in the database.

*22:39*
It's a little similar to the merging idea, but rather we can organize our database by clustering them, but still keeping the database key value pairs separate within the clusters, but we use the cluster just to find what are the most relevant keys and values. To further limit how many keys and values we actually have to or how many keys we have to analyze and evaluate for the sorry, for the attention. So very quick summary.

*23:19*
Sorry. I'll let you guys read the summary slide while I go get some water. So yes, in summary, here introducing the retrieval-centric deep learning paradigm where we want to replace weight matrices with growing databases.

*23:48*
There's a lot of beautiful theory and math behind the layers. I'm not the theory expert on the team, but there's quite a few of my co-authors that are definitely happy to discuss all of the theory behind it. In the paper at the main conference, you can find all of the theory as well as some toy experiments.

*24:15*
With our RCDL layers, we have some pretty positive results in terms of sample efficiency, but then we're still exploring exactly how to keep these methods at least somewhat computationally tractable, especially for researchers that don't necessarily have Google scale computes But hopefully someday all this compute might be a bit more feasible for everyone and these methods will continue to get cheaper. So we have lots of open and exciting research directions. If you have further ideas or questions, please do reach out.

*24:55*
Codes to the paper and associated code for that version. And please do ask questions now and reach out over email if you would like.

**Sylvain Chevallier**
*25:14*
Thank you so much. We have time for a few questions. Yes.

**Guillaume Charpiat**
*25:21*
Okay. I have a question. I was a bit surprised when you you write the function as the integral over the past of the ways moved and so on. So actually that's something that is used sometimes when you want to track like the importance of each sample the for the metal. But I would have thought that the kernel should be like the neural tangent kernel at time t integrated and some the kernel is changing with time and it should have been but one and while here you're playing with other kernels so but it still works that's

**Kaitlin Maile**
*25:59*
yeah Yeah, we're quite surprised that you can imagine that the first few examples you saw, your neural network was in a very different state at that time. And the The inputs coming into that layer were very different than they were now, but using the dual view, like How that weight matrix is currently set up and necessarily has that and is just performing the linear attention over it, but because all of the values afterwards are all basically the corrections to the past or corrections to the past state is basically how that idea like kind of still holds. But yes, I completely agree that it seems weird that we're still kind of paying attention to like certain parts of our past that we might not necessarily want to and that's why we thought that pruning would work super well and we're s we were surprised that it didn't. But maybe there is a way to kind of, whenever you do want to prune the database, maybe there's a way to update all of the kind of remaining parts of the database to try to correct for those errors And that's something that we would love to explore more.

**Guillaume Charpiat**
*27:18*
What you have in the paper is that it's a proof, is it an exact representation or it's an approximation

**Kaitlin Maile**
*27:24*
All of the theory in the paper is exact. And then there are Some kind of toy experiments in there that are the only approximations are gonna be just the necessary approximations you have to have in order to be representable in floating point, for example. Yeah.

**Rupert Mitchell**
*27:48*
Regarding this this clustering idea, is the so is so is the I I guess the idea is to make the make the read cheaper.

**Kaitlin Maile**
*27:54*
Yeah.

**Rupert Mitchell**
*27:54*
Like the thing you would ideally like to do is to have some small contribution from the keys which are far away from you and a large contribution from the keys which are near you, right? And then are you so I can imagine you you find like you find the key cluster which looks most relevant and then you go zoom in this key cluster and you make the full update for everything in this key cluster. For the key clusters which you don't descend into, is the idea to like use like some coarse summary of everything in there? Like imag like or is is it or or do you completely ignore it? Does it work to completely ignore it or do you need to like say take the I assume you have the centroid of the centroids when you were deciding what you then like use the centroid of the centroids in order to like roughly get what you would have got

**Kaitlin Maile**
*28:31*
Exactly.

**Rupert Mitchell**
*28:32*
Yeah.

**Kaitlin Maile**
*28:32*
Yes. So that's essentially what we do. Because yeah, exactly as I sh how I showed for the merging ideas that like it still works to have centroids be all of your values and keys and values.

*28:46*
And then we use that same thing for clustering. Like we'll still on all of the top level centroids. Those can all influence the the computation, but then exactly as you said, we can zoom into the largest weighted cluster and then actually perform the whole attention across it.

*29:07*
Yeah, ex that's exactly where the inspiration came from. Yes. Yeah.

**Rupert Mitchell**
*29:15*
This is an efficient attention algorithm. Yes.

**Kaitlin Maile**
*29:20*
Yeah. Well, different kind of attention. Is

**Sylvain Chevallier**
*29:25*
there any any other questions?

**Participant**
*29:31*
That problem needs to change in the beginning of training and

**Kaitlin Maile**
*29:34*
yes.

**Participant**
*29:34*
Do you have a way to schedule that?

**Kaitlin Maile**
*29:37*
I'm currently looking into better ways to schedule it. My my hunch is that scheduling it the same way that scheduling a l learning rate would make the most sense. Kind of as I said, you probably don't want to record a lot right in those first few steps And you want to kind of decay what you learn over time. So having like a very quick increase and then cosine decay would make the most sense.

**Participant**
*30:06*
For no stage.

**Kaitlin Maile**
*30:08*
Exactly. Yeah.

**Sylvain Chevallier**
*30:13*
Okay If there is no other question we could thank you again.

